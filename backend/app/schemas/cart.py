from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from .car import CarResponse

class CartItemBase(BaseModel):
    car_id: int
    quantity: int = 1

class CartItemCreate(CartItemBase):
    pass

class CartItemResponse(BaseModel):
    id: int
    user_id: int
    car_id: int
    quantity: int
    created_at: datetime
    car: CarResponse

    class Config:
        from_attributes = True
