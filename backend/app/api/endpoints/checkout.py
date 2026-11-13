from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.api.dependencies import get_current_user
from app.models.user import User
from app.models.cart import CartItem
from app.models.order import Order, OrderItem
from app.schemas.order import CheckoutResponse

router = APIRouter()

@router.post("/", response_model=CheckoutResponse)
def checkout(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # 1. Get all cart items for user
    cart_items = db.query(CartItem).filter(CartItem.user_id == current_user.id).all()
    
    if not cart_items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    # 2. Calculate total price
    total_amount = 0
    for item in cart_items:
        total_amount += item.car.price * item.quantity

    # 3. Create new order (status = "paid")
    db_order = Order(
        user_id=current_user.id,
        total_amount=total_amount,
        status="paid"
    )
    db.add(db_order)
    db.flush() # Get order ID before committing

    # 4. Create order items for each car
    for item in cart_items:
        db_order_item = OrderItem(
            order_id=db_order.id,
            car_id=item.car_id,
            price=item.car.price,
            quantity=item.quantity
        )
        db.add(db_order_item)

    # 5. Delete user's cart items after success
    for item in cart_items:
        db.delete(item)

    db.commit()
    db.refresh(db_order)

    return {
        "order_id": db_order.id,
        "total_amount": total_amount,
        "message": "Payment successful. Your order has been placed.",
        "success": True
    }
