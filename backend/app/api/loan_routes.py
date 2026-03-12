from fastapi import APIRouter

router = APIRouter()

@router.get("/loans")
async def get_loans():
    return {"message": "Loans endpoint working"}