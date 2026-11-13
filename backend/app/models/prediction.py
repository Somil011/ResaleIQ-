from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.database import Base


class CarPrediction(Base):
    __tablename__ = "car_predictions"

    id             = Column(Integer, primary_key=True, index=True)
    user_id        = Column(Integer, ForeignKey("users.id"))

    # Car identity
    name           = Column(String,  nullable=False)
    year           = Column(Integer, nullable=False)
    km_driven      = Column(Integer, nullable=False)
    fuel           = Column(String,  nullable=False)
    seller_type    = Column(String,  nullable=False)
    transmission   = Column(String,  nullable=False)
    owner          = Column(String,  nullable=False)
    mileage        = Column(Float,   nullable=False)
    engine         = Column(Integer, nullable=False)
    max_power      = Column(Float,   nullable=False)
    seats          = Column(Integer, nullable=False)

    # AI outputs
    damage_score   = Column(Float,   nullable=False, default=0.5)
    predicted_price= Column(Float,   nullable=False)

    created_at     = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", back_populates="predictions")
    car  = relationship("Car",  back_populates="prediction", uselist=False)
