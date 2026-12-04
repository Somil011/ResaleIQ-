"""
model_loader.py
---------------
Thread-safe lazy loading for the ResaleIQ price prediction model (scikit-learn)
and CNN car damage detection model (LiteRT / TensorFlow Lite).
"""

import gc
import io
import os
import threading
from pathlib import Path

# Keep native math/BLAS thread pools minimal for 512 MB deployments
os.environ.setdefault("OMP_NUM_THREADS", "1")
os.environ.setdefault("OPENBLAS_NUM_THREADS", "1")
os.environ.setdefault("MKL_NUM_THREADS", "1")

# ── Paths ──────────────────────────────────────────────────────────────────────
_BASE = Path(__file__).parent  # backend/app/ml_models/
PRICE_MODEL_PATH = _BASE / "resaleiq_params1.pkl"
DAMAGE_MODEL_PATH = _BASE / "damage_car_model.tflite"

# ── Thread-safe singletons & locks ─────────────────────────────────────────────
_price_model = None
_price_model_lock = threading.Lock()

_damage_interpreter = None
_damage_input_index = None
_damage_output_index = None
_damage_model_lock = threading.Lock()
_damage_inference_lock = threading.Lock()


def get_price_model():
    """
    Lazily load and cache the scikit-learn price prediction pipeline.
    Thread-safe via double-checked locking so only one instance is loaded.
    """
    global _price_model

    if _price_model is None:
        with _price_model_lock:
            if _price_model is None:
                import joblib

                if not PRICE_MODEL_PATH.exists():
                    raise FileNotFoundError(
                        f"Price prediction model not found at {PRICE_MODEL_PATH}"
                    )

                _price_model = joblib.load(PRICE_MODEL_PATH)
                gc.collect()
                print("[ResaleIQ] [OK] Price model loaded: resaleiq_params1.pkl")

    return _price_model


def _get_tflite_interpreter_class():
    """Load lightweight LiteRT / TFLite Interpreter without full TensorFlow."""
    try:
        from ai_edge_litert.interpreter import Interpreter

        return Interpreter
    except ImportError:
        try:
            from tflite_runtime.interpreter import Interpreter  # type: ignore

            return Interpreter
        except ImportError as exc:
            raise RuntimeError(
                "Lightweight TFLite runtime is not installed. "
                "Install 'ai-edge-litert' to run damage detection."
            ) from exc


def get_damage_model():
    """
    Lazily load and cache the quantized TFLite damage detection interpreter.
    Thread-safe via double-checked locking so only one instance is loaded.
    """
    global _damage_interpreter, _damage_input_index, _damage_output_index

    if _damage_interpreter is None:
        with _damage_model_lock:
            if _damage_interpreter is None:
                if not DAMAGE_MODEL_PATH.exists():
                    raise FileNotFoundError(
                        f"TFLite damage model not found at {DAMAGE_MODEL_PATH}"
                    )

                Interpreter = _get_tflite_interpreter_class()
                interpreter = Interpreter(
                    model_path=str(DAMAGE_MODEL_PATH),
                    num_threads=1,
                )
                interpreter.allocate_tensors()

                _damage_input_index = interpreter.get_input_details()[0]["index"]
                _damage_output_index = interpreter.get_output_details()[0]["index"]
                _damage_interpreter = interpreter
                gc.collect()
                print("[ResaleIQ] [OK] TFLite damage model loaded: damage_car_model.tflite")

    return _damage_interpreter


# ── Image pre-processing helper ────────────────────────────────────────────────
def preprocess_image(image_bytes: bytes):
    """
    Decode raw image bytes, resize to (224, 224), normalise to [0, 1],
    and return a batch-ready float32 numpy array of shape (1, 224, 224, 3).
    """
    import numpy as np
    from PIL import Image  # type: ignore

    with io.BytesIO(image_bytes) as buf, Image.open(buf) as raw_img:
        with raw_img.convert("RGB") as rgb_img:
            with rgb_img.resize((224, 224)) as resized_img:
                arr = np.asarray(resized_img, dtype=np.float32)

    if not arr.flags.writeable:
        arr = arr.copy()
    arr /= 255.0
    return np.expand_dims(arr, axis=0)  # add batch dim -> (1, 224, 224, 3)


# ── Damage-score helper ────────────────────────────────────────────────────────
def get_damage_score(image_bytes: bytes) -> float:
    """
    Class 0 = damaged, Class 1 = undamaged.
    Returns actual damage probability between 0 and 1.
    """
    if not image_bytes:
        raise ValueError("Empty image payload provided for damage detection.")

    interpreter = get_damage_model()
    img_array = preprocess_image(image_bytes)

    # TFLite Interpreter tensor buffers are not thread-safe across concurrent invokes
    with _damage_inference_lock:
        interpreter.set_tensor(_damage_input_index, img_array)
        interpreter.invoke()
        prediction = interpreter.get_tensor(_damage_output_index).copy()

    del img_array
    damage_probability = float(prediction[0][0])
    return round(damage_probability, 4)
