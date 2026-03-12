from sqlalchemy.orm import Session
from datetime import datetime

from app.models.loan_model import Loan
from app.intelligence.risk_model import calculate_risk_score
from app.intelligence.financial_forecast import calculate_emi


def apply_for_loan(user_id: int, loan_data: dict, db: Session):

    risk_score = calculate_risk_score(user_id, loan_data, db)

    if risk_score > 70:
        return {"error": "Loan application rejected due to high risk score."}

    emi, total_payment, total_interest = calculate_emi(
        loan_data.get("amount"),
        loan_data.get("interest_rate"),
        loan_data.get("tenure_months")
    )

    new_loan = Loan(
        user_id=user_id,
        amount=loan_data.get("amount"),
        interest_rate=loan_data.get("interest_rate"),
        tenure_months=loan_data.get("tenure_months"),
        emi=emi,
        total_payment=total_payment,
        total_interest=total_interest,
        status="pending",
        application_date=datetime.utcnow(),
        risk_score=risk_score
    )

    db.add(new_loan)
    db.commit()
    db.refresh(new_loan)

    return {
        "loan_id": new_loan.id,
        "emi": emi,
        "total_payment": total_payment,
        "total_interest": total_interest
    }


def get_loan_status(loan_id: int, db: Session):

    loan = db.query(Loan).filter(Loan.id == loan_id).first()

    if not loan:
        return {"error": "Loan not found"}

    return {
        "loan_id": loan.id,
        "status": loan.status,
        "amount": loan.amount,
        "emi": loan.emi,
        "application_date": loan.application_date
    }


def approve_loan(loan_id: int, admin_id: int, db: Session):

    loan = db.query(Loan).filter(Loan.id == loan_id).first()

    if not loan:
        return {"error": "Loan not found"}

    loan.status = "approved"
    loan.approval_date = datetime.utcnow()
    loan.approved_by = admin_id

    db.commit()
    db.refresh(loan)

    return {"message": "Loan approved", "loan_id": loan.id}


def get_all_loans(skip: int, limit: int, db: Session):

    loans = db.query(Loan).offset(skip).limit(limit).all()

    return loans