from pydantic import BaseModel
from datetime import datetime

class TestDriveRequestBase(BaseModel):
    car_id: int

class TestDriveRequestCreate(TestDriveRequestBase):
    pass

class TestDriveRequestResponse(TestDriveRequestBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True
