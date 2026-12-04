"""
cloudinary_service.py
---------------------
Reusable Cloudinary image validation, upload, and rollback cleanup service.
Never falls back to local disk storage in production.
"""

import io
import logging
import threading
from typing import Optional, Sequence, Tuple

import cloudinary
import cloudinary.uploader

from app.core.config import settings

logger = logging.getLogger(__name__)

MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024  # 10 MB per image
MAX_IMAGES_PER_UPLOAD = 10
ALLOWED_CONTENT_TYPES = {
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
}
ALLOWED_IMAGE_FORMATS = {"JPEG", "PNG", "WEBP"}
CLOUDINARY_FOLDER = "resaleiq/cars"

_config_lock = threading.Lock()
_configured_signature: Optional[Tuple[str, str, str]] = None


class CloudinaryConfigError(RuntimeError):
    """Raised when required Cloudinary environment variables are missing."""


class ImageValidationError(ValueError):
    """Raised when an uploaded image fails size or format validation."""


class CloudinaryUploadError(RuntimeError):
    """Raised when uploading an image to Cloudinary fails."""


def ensure_cloudinary_configured() -> None:
    """
    Validate and initialize Cloudinary SDK configuration in a thread-safe manner.
    Raises CloudinaryConfigError if any credential is missing.
    """
    global _configured_signature

    cloud_name = (settings.CLOUDINARY_CLOUD_NAME or "").strip()
    api_key = (settings.CLOUDINARY_API_KEY or "").strip()
    api_secret = (settings.CLOUDINARY_API_SECRET or "").strip()

    if not cloud_name or not api_key or not api_secret:
        raise CloudinaryConfigError(
            "Cloudinary storage is not configured. "
            "Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET."
        )

    signature = (cloud_name, api_key, api_secret)
    if _configured_signature != signature:
        with _config_lock:
            if _configured_signature != signature:
                cloudinary.config(
                    cloud_name=cloud_name,
                    api_key=api_key,
                    api_secret=api_secret,
                    secure=True,
                )
                _configured_signature = signature


def validate_image_bytes(
    image_bytes: bytes,
    content_type: Optional[str] = None,
    filename: Optional[str] = None,
) -> None:
    """
    Validate uploaded image bytes without decoding full pixel buffers into RAM.
    """
    label = filename or "image"
    if not image_bytes:
        raise ImageValidationError(f"Uploaded file '{label}' is empty.")

    if len(image_bytes) > MAX_IMAGE_SIZE_BYTES:
        max_mb = MAX_IMAGE_SIZE_BYTES // (1024 * 1024)
        raise ImageValidationError(
            f"Uploaded file '{label}' exceeds the {max_mb} MB size limit."
        )

    if content_type:
        normalized_ct = content_type.split(";")[0].strip().lower()
        if normalized_ct != "application/octet-stream" and normalized_ct not in ALLOWED_CONTENT_TYPES:
            raise ImageValidationError(
                f"Unsupported media type '{content_type}' for '{label}'. "
                "Allowed types: JPEG, PNG, WEBP."
            )

    from PIL import Image, UnidentifiedImageError

    try:
        with io.BytesIO(image_bytes) as buf, Image.open(buf) as img:
            img_format = (img.format or "").upper()
            if img_format not in ALLOWED_IMAGE_FORMATS:
                raise ImageValidationError(
                    f"Unsupported image format '{img_format or 'unknown'}' for '{label}'. "
                    "Allowed formats: JPEG, PNG, WEBP."
                )
            img.verify()
    except ImageValidationError:
        raise
    except (UnidentifiedImageError, OSError, ValueError) as exc:
        raise ImageValidationError(
            f"Uploaded file '{label}' is not a valid image."
        ) from exc


def upload_car_image(
    image_bytes: bytes,
    filename: Optional[str] = None,
) -> Tuple[str, str]:
    """
    Upload a single validated car image to Cloudinary and return (secure_url, public_id).
    """
    ensure_cloudinary_configured()

    try:
        with io.BytesIO(image_bytes) as buf:
            result = cloudinary.uploader.upload(
                buf,
                folder=CLOUDINARY_FOLDER,
                resource_type="image",
                use_filename=False,
                unique_filename=True,
                overwrite=False,
            )
    except Exception as exc:
        raise CloudinaryUploadError(
            f"Failed to upload '{filename or 'image'}' to Cloudinary: {exc}"
        ) from exc

    secure_url = result.get("secure_url")
    public_id = result.get("public_id")
    if not secure_url or not str(secure_url).startswith("https://") or not public_id:
        raise CloudinaryUploadError(
            f"Cloudinary returned an incomplete upload response for '{filename or 'image'}'."
        )

    return str(secure_url), str(public_id)


def delete_cloudinary_images(public_ids: Sequence[str]) -> None:
    """
    Best-effort rollback cleanup for partially uploaded Cloudinary images.
    """
    if not public_ids:
        return

    try:
        ensure_cloudinary_configured()
    except CloudinaryConfigError:
        return

    for public_id in public_ids:
        try:
            cloudinary.uploader.destroy(
                public_id,
                resource_type="image",
                invalidate=True,
            )
        except Exception as exc:
            logger.warning(
                "Failed to delete Cloudinary asset '%s' during cleanup: %s",
                public_id,
                exc,
            )
