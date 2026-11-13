from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional
from .car import CarResponse

class OrderItemResponse(BaseModel):
    id: int
    order_id: int
    car_id: int
    price: float
    quantity: int
    car: CarResponse

    class Config:
        from_attributes = True

class OrderResponse(BaseModel):
    id: int
    user_id: int
    total_amount: float
    status: str
    created_at: datetime
    items: List[OrderItemResponse]

    class Config:
        from_attributes = True

class CheckoutResponse(BaseModel):
    order_id: int
    total_amount: float
    message: str
    success: bool
