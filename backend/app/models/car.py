from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.database import Base

class Car(Base):
    __tablename__ = "cars"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True, nullable=False)
    brand = Column(String, index=True, nullable=False)
    model = Column(String, index=True, nullable=False)
    year = Column(Integer, nullable=False)
    price = Column(Float, nullable=False)
    description = Column(Text, nullable=False)
    image = Column(String, nullable=True) # Thumbnail/Main image
    images = Column(JSON, nullable=True)  # List of all image paths
    fuel = Column(String, nullable=True)
    transmission = Column(String, nullable=True)
    km_driven = Column(Integer, nullable=True)
    damage_score = Column(Float, nullable=True)
    
    owner_id = Column(Integer, ForeignKey("users.id"))
    prediction_id = Column(Integer, ForeignKey("car_predictions.id"))
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    owner = relationship("User", back_populates="cars")
    prediction = relationship("CarPrediction", back_populates="car")
    test_drive_requests = relationship("TestDriveRequest", back_populates="car")
    cart_items = relationship("CartItem", back_populates="car")
    order_items = relationship("OrderItem", back_populates="car")
