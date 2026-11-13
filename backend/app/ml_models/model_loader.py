"""
model_loader.py
---------------
Loads the ML price model and CNN damage model once at startup.
Both are exposed as module-level singletons used by the route handler.
"""


import joblib
import numpy as np
from pathlib import Path

# ── Paths ──────────────────────────────────────────────────────────────────────
_BASE = Path(__file__).parent  # backend/app/ml_models/
PRICE_MODEL_PATH  = _BASE / "resaleiq_params1.pkl"
DAMAGE_MODEL_PATH = _BASE / "damage_car_model.h5"

# ── Price model (scikit-learn / sklearn pipeline via joblib) ───────────────────
try:
    price_model = joblib.load(PRICE_MODEL_PATH)
    print(f"[ResaleIQ] [OK] New price model loaded: resaleiq_params1.pkl")
except Exception as e:
    price_model = None
    print(f"[ResaleIQ] [ERROR] Price model failed to load: {e}")

# ── Damage model (Keras / TensorFlow CNN) ──────────────────────────────────────
try:
    # Import lazily so the app still starts even if TF isn't installed
    from tensorflow.keras.models import load_model  # type: ignore
    damage_model = load_model(str(DAMAGE_MODEL_PATH))
    print(f"[ResaleIQ] [OK] Damage model loaded from {DAMAGE_MODEL_PATH}")
except Exception as e:
    damage_model = None
    print(f"[ResaleIQ] [ERROR] Damage model failed to load: {e}")


# ── Image pre-processing helper ────────────────────────────────────────────────
def preprocess_image(image_bytes: bytes) -> np.ndarray:
    """
    Decode raw image bytes, resize to (224, 224), normalise to [0, 1],
    and return a batch-ready numpy array of shape (1, 224, 224, 3).
    """
    import io
    from PIL import Image  # type: ignore

    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = img.resize((224, 224))
    arr = np.array(img, dtype=np.float32) / 255.0  # normalise
    return np.expand_dims(arr, axis=0)              # add batch dim → (1,224,224,3)


# ── Damage-score helper ────────────────────────────────────────────────────────
def get_damage_score(image_bytes: bytes) -> float:
    """
    Class 0 = damaged
    Class 1 = undamaged

    Returns actual damage probability between 0 and 1.
    """
    if damage_model is None:
        return 0.5

    img_array = preprocess_image(image_bytes)
    prediction = damage_model.predict(img_array, verbose=0)

    damage_probability = float(prediction[0][0])

    print("\n================ DAMAGE MODEL DEBUG ================")
    print("RAW PREDICTION:", prediction)
    print("DAMAGE PROBABILITY:", damage_probability)
    print("UNDAMAGED PROBABILITY:", float(prediction[0][1]))
    print("=====================================================\n")

    return round(damage_probability, 4)
