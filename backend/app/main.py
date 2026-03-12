from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

from app.api import loan_routes, user_routes
from app.connection.config import settings
from app.database.database import engine
from app.models import user_model, loan_model

app = FastAPI(
    title="Loan Management System API",
    description="Person 1: API & Authentication Module",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Create database tables
user_model.Base.metadata.create_all(bind=engine)
loan_model.Base.metadata.create_all(bind=engine)

# CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(loan_routes.router, prefix="/api")
app.include_router(user_routes.router, prefix="/api")


@app.get("/")
async def root():
    return {
        "message": "Loan Management System API",
        "status": "running",
        "timestamp": datetime.now()
    }