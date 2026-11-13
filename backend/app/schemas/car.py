from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime


# ── Marketplace car response ───────────────────────────────────────────────────
class CarBase(BaseModel):
    title: str
    brand: str
    model: str
    year: int
    price: float
    description: str
    image: Optional[str] = None
    images: Optional[List[str]] = None
    fuel: Optional[str] = None
    transmission: Optional[str] = None
    km_driven: Optional[int] = None
    damage_score: Optional[float] = None


class CarCreate(CarBase):
    pass


class CarResponse(CarBase):
    id: int
    owner_id: int
    created_at: datetime

    class Config:
        from_attributes = True


# ── predict-and-list response ──────────────────────────────────────────────────
class PredictAndListResponse(BaseModel):
    predicted_price: float
    damage_score: float
    message: str


