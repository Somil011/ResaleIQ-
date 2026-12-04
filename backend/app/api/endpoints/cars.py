"""
cars.py  –  /api/cars endpoints
---------------------------------
POST /api/cars/predict-and-list
  • Accepts multipart form-data (car fields + image file)
  • Runs CNN damage detection → damage_score  (returned in response only)
  • Computes car_age = current_year - year
  • Runs ML price model with exact 12 features the model was trained on
  • Saves prediction + marketplace listing to DB
  • Returns predicted_price, damage_score, message
"""

import datetime
import math
from typing import List
from fastapi import APIRouter, Depends, Form, File, UploadFile, HTTPException
from sqlalchemy.orm import Session
from starlette.concurrency import run_in_threadpool

from app.models.car import Car
from app.models.user import User
from app.models.prediction import CarPrediction
from app.schemas.car import PredictAndListResponse, CarResponse
from app.api.dependencies import get_current_user, get_db
from app.ml_models.model_loader import get_price_model, get_damage_score
from app.services.cloudinary_service import (
    CloudinaryConfigError,
    CloudinaryUploadError,
    ImageValidationError,
    MAX_IMAGES_PER_UPLOAD,
    delete_cloudinary_images,
    ensure_cloudinary_configured,
    upload_car_image,
    validate_image_bytes,
)

from app.models.test_drive import TestDriveRequest

router = APIRouter()

# GET ALL CARS
@router.get("/", response_model=List[CarResponse])
def get_all_cars(db: Session = Depends(get_db)):
    return db.query(Car).all()


# GET SINGLE CAR
@router.get("/{car_id}", response_model=CarResponse)
def get_car_by_id(car_id: int, db: Session = Depends(get_db)):
    car = db.query(Car).filter(Car.id == car_id).first()

    if not car:
        raise HTTPException(status_code=404, detail="Car not found")

    return car




# ==============================
# 🔥 FIXED FEATURE BUILDER
# ==============================
def build_feature_df(
    name,
    km_driven,
    fuel,
    seller_type,
    transmission,
    owner,
    mileage,
    engine,
    max_power,
    seats,
    car_age,
):
    # Pass FULL name as the model was trained on it
    # 🔥 FEATURE CLIPPING (STRICT)
    engine_clipped = min(float(engine), 3000.0)
    max_power_clipped = min(float(max_power), 200.0)
    car_age_clipped = max(min(float(car_age), 15.0), 1.0)
    mileage_clipped = max(min(float(mileage), 30.0), 5.0)
    km_driven_clipped = max(min(float(km_driven), 200000.0), 1000.0)

    import pandas as pd

    data = {
        "name": [name.strip()],
        "km_driven": [km_driven_clipped],
        "fuel": [fuel],
        "seller_type": [seller_type],
        "transmission": [transmission],
        "owner": [owner],
        "mileage": [mileage_clipped],
        "engine": [engine_clipped],
        "max_power": [max_power_clipped],
        "seats": [float(seats)],
        "car_age": [car_age_clipped],
    }

    return pd.DataFrame(data)


# ==============================
# 🚀 MAIN ENDPOINT
# ==============================
@router.post("/predict-and-list", response_model=PredictAndListResponse)
async def predict_and_list_car(
    name: str = Form(...),
    year: int = Form(...),
    km_driven: int = Form(...),
    fuel: str = Form(...),
    seller_type: str = Form(...),
    transmission: str = Form(...),
    owner: str = Form(...),
    mileage: float = Form(...),
    engine: int = Form(...),
    max_power: float = Form(...),
    seats: int = Form(...),
    images: List[UploadFile] = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    # ==============================
    # UPLOAD VALIDATION & CLOUDINARY
    # ==============================
    if not images:
        raise HTTPException(status_code=400, detail="At least one car image is required")

    if len(images) > MAX_IMAGES_PER_UPLOAD:
        raise HTTPException(
            status_code=400,
            detail=f"Maximum {MAX_IMAGES_PER_UPLOAD} images allowed per listing",
        )

    try:
        ensure_cloudinary_configured()
    except CloudinaryConfigError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc

    image_urls: List[str] = []
    uploaded_public_ids: List[str] = []
    damage_score: float = 0.0
    loaded_price_model = None

    try:
        for i, image in enumerate(images):
            try:
                content = await image.read()
            finally:
                await image.close()

            validate_image_bytes(
                content,
                content_type=image.content_type,
                filename=image.filename,
            )

            if i == 0:
                # Load price model before TFLite interpreter to keep cold-start peak RAM minimal
                loaded_price_model = get_price_model()
                # Run TFLite damage detection on the first image bytes before releasing them
                damage_score = get_damage_score(content)

            secure_url, public_id = await run_in_threadpool(
                upload_car_image,
                content,
                image.filename,
            )
            del content

            image_urls.append(secure_url)
            uploaded_public_ids.append(public_id)

        # ==============================
        # FEATURE ENGINEERING
        # ==============================
        current_year = datetime.datetime.now().year
        car_age = current_year - year

        # ==============================
        # BUILD FEATURES
        # ==============================
        df = build_feature_df(
            name,
            km_driven,
            fuel,
            seller_type,
            transmission,
            owner,
            mileage,
            engine,
            max_power,
            seats,
            car_age,
        )

        # ==============================
        # 🔥 DEBUG PRINT
        # ==============================
        print("\n🚨 MODEL INPUT")
        print(df.to_dict())
        print("EXPECTED:", loaded_price_model.feature_names_in_)

        # 🚨 DEBUG: Force validation
        if df["car_age"].iloc[0] > 50:
            raise ValueError("❌ car_age is wrong")

        # ==============================
        # PREDICTION
        # ==============================
        log_pred = loaded_price_model.predict(df)[0]

        # Convert from log scale
        price = math.exp(float(log_pred))

        # 🔥 CALIBRATION LAYER
        price = price * 1.2

        # 🔥 SEGMENT-BASED ADJUSTMENT
        if "fortuner" in name.lower():
            price *= 1.1
        elif "suv" in name.lower():
            price *= 1.08

        # 🔥 STABILIZATION (LATEST TUNING)
        # Less aggressive damping for realistic market range
        price = (price * 0.95) + 150000

        price = max(50000, round(price, 2))

        print("RAW OUTPUT:", log_pred)
        print("FINAL CALIBRATED PRICE:", price)

        # ==============================
        # SAVE DB
        # ==============================
        pred = CarPrediction(
            user_id=current_user.id,
            name=name.strip(),
            year=year,
            km_driven=km_driven,
            fuel=fuel,
            seller_type=seller_type,
            transmission=transmission,
            owner=owner,
            mileage=mileage,
            engine=engine,
            max_power=max_power,
            seats=seats,
            damage_score=damage_score,
            predicted_price=price,
        )
        db.add(pred)
        db.flush()

        car = Car(
            title=name,
            brand=name.split()[0],
            model=" ".join(name.split()[1:]),
            year=year,
            price=price,
            description=f"{name} ({year}) | {km_driven} km | {fuel} | {transmission} | {owner}",
            owner_id=current_user.id,
            prediction_id=pred.id,
            image=image_urls[0],
            images=image_urls,
            fuel=fuel,
            transmission=transmission,
            km_driven=km_driven,
            damage_score=damage_score,
        )

        db.add(car)
        db.commit()

        return {
            "predicted_price": price,
            "damage_score": damage_score,
            "message": "Car listed successfully",
        }
    except HTTPException:
        db.rollback()
        if uploaded_public_ids:
            await run_in_threadpool(delete_cloudinary_images, uploaded_public_ids)
        raise
    except ImageValidationError as exc:
        db.rollback()
        if uploaded_public_ids:
            await run_in_threadpool(delete_cloudinary_images, uploaded_public_ids)
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except CloudinaryConfigError as exc:
        db.rollback()
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except CloudinaryUploadError as exc:
        db.rollback()
        if uploaded_public_ids:
            await run_in_threadpool(delete_cloudinary_images, uploaded_public_ids)
        raise HTTPException(status_code=502, detail=str(exc)) from exc
    except Exception as exc:
        db.rollback()
        if uploaded_public_ids:
            await run_in_threadpool(delete_cloudinary_images, uploaded_public_ids)
        raise HTTPException(status_code=500, detail=f"Failed to process car listing: {exc}") from exc

@router.post("/{car_id}/test-drive")
def request_test_drive(
    car_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # check car exists
    car = db.query(Car).filter(Car.id == car_id).first()
    if not car:
        raise HTTPException(status_code=404, detail="Car not found")

    # create request
    request = TestDriveRequest(
        user_id=current_user.id,
        car_id=car_id
    )

    db.add(request)
    db.commit()
    db.refresh(request)

    return {"message": "Test drive requested successfully"}