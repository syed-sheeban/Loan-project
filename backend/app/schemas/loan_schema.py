from pydantic import BaseModel


class LoanCreate(BaseModel):
    user_id: int
    amount: float


class LoanResponse(BaseModel):
    id: int
    user_id: int
    amount: float
    status: str

    class Config:
        from_attributes = True