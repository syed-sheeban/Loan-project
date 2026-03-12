"""
Authentication service for LoanPilot
"""
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from app.models.user_model import User
from app.services.hashing import hash_password, verify_password


def authenticate_user(username: str, password: str, db: Session):
    """
    Authenticate user by username and password.
    Returns user if valid, else None.
    """
    user = db.query(User).filter(User.username == username).first()
    if not user:
        return None
    if not verify_password(password, user.hashed_password):
        return None
    return user


def register_user(user_data, db: Session):
    """
    Register a new user. Returns success message and user_id or error.
    """
    # Check if username or email already exists
    existing_user = db.query(User).filter(
        (User.username == user_data.username) | (User.email == user_data.email)
    ).first()
    if existing_user:
        return {"error": "Username or email already exists"}

    # Hash password and create user
    hashed_pw = hash_password(user_data.password)
    new_user = User(
        username=user_data.username,
        email=user_data.email,
        full_name=user_data.full_name,
        hashed_password=hashed_pw
    )

    db.add(new_user)
    try:
        db.commit()
        db.refresh(new_user)
        return {"message": "User registered successfully", "user_id": new_user.id}
    except IntegrityError:
        db.rollback()
        return {"error": "Registration failed due to database error"}