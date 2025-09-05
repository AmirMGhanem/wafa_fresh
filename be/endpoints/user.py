from typing import Text
from models import Receipt

from fastapi import APIRouter, Depends

from core.db import get_db

router = APIRouter()


@router.get("/test")
async def get_users(db=Depends(get_db)):
    result = db.query(Receipt).first()
    print(f"First receipt from DB: {result}")

    if result and result.store_name=="test":
        return {"message": "User endpoint is working!"}
    else:
        return {"message": "No receipts found or store_name is missing."}




# orders list
