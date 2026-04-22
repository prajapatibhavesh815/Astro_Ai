from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from datetime import datetime

class RegisterRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=8)
    dob: str  # YYYY-MM-DD
    tob: str  # HH:mm or "unknown"
    placeOfBirth: str
    lat: float
    lng: float
    timezone: float
    gender: str
    language: str = "en"

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    dob: str
    tob: str
    placeOfBirth: str
    lat: float
    lng: float
    timezone: float
    gender: str
    language: str
    sunSign: Optional[str] = None
    moonSign: Optional[str] = None
    risingSign: Optional[str] = None
    createdAt: Optional[str] = None

    class Config:
        from_attributes = True

class AuthResponse(BaseModel):
    token: str
    user: UserResponse

class ErrorResponse(BaseModel):
    error: str
    message: str
    field: Optional[str] = None

class LocationSearchResult(BaseModel):
    place_name: str
    latitude: float
    longitude: float
    country: str
