from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.db.database import get_db
from app.api.dependencies import get_current_user
from app.models.user import User
from app.models.cart import CartItem
from app.models.car import Car
from app.schemas.cart import CartItemCreate, CartItemResponse

router = APIRouter()

@router.post("/", response_model=CartItemResponse)
def add_to_cart(
    item: CartItemCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Check if car exists
    car = db.query(Car).filter(Car.id == item.car_id).first()
    if not car:
        raise HTTPException(status_code=404, detail="Car not found")

    # Check if duplicate
    existing_item = db.query(CartItem).filter(
        CartItem.user_id == current_user.id,
        CartItem.car_id == item.car_id
    ).first()
    
    if existing_item:
        # Instead of error, maybe just increment quantity or return existing
        # The user said "Prevent duplicate", so I'll return existing or raise error.
        # Let's just return existing for now or raise 400.
        raise HTTPException(status_code=400, detail="Car already in cart")

    db_item = CartItem(
        user_id=current_user.id,
        car_id=item.car_id,
        quantity=item.quantity
    )
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.get("/", response_model=List[CartItemResponse])
def get_cart(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return db.query(CartItem).filter(CartItem.user_id == current_user.id).all()

@router.delete("/{item_id}")
def remove_from_cart(
    item_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    db_item = db.query(CartItem).filter(
        CartItem.id == item_id,
        CartItem.user_id == current_user.id
    ).first()
    
    if not db_item:
        raise HTTPException(status_code=404, detail="Cart item not found")
    
    db.delete(db_item)
    db.commit()
    return {"message": "Item removed from cart"}
