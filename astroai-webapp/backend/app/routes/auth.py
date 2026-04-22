from fastapi import APIRouter, Depends, HTTPException, status, Header
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
import uuid
from database import get_db
from app.models.user import User
from app.schemas.auth import RegisterRequest, LoginRequest, AuthResponse, ErrorResponse, UserResponse
from app.utils.jwt import create_token, decode_token
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/auth", tags=["auth"])

def get_current_user(authorization: str = Header(None), db: Session = Depends(get_db)):
    """Extract current user from JWT token in Authorization header"""
    try:
        if not authorization:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Authorization header required"
            )
        
        # Extract token from "Bearer <token>"
        parts = authorization.split()
        if len(parts) != 2 or parts[0].lower() != "bearer":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authorization header format"
            )
        
        token = parts[1]
        payload = decode_token(token)
        
        if not payload:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or expired token"
            )
        
        user_id = payload.get('user_id')
        user = db.query(User).filter(User.id == user_id).first()
        
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="User not found"
            )
        
        return user
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Token validation error: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )

@router.post("/register", response_model=AuthResponse)
async def register(data: RegisterRequest, db: Session = Depends(get_db)):
    """Register a new user"""
    try:
        logger.info(f"Registration attempt for email: {data.email}")
        
        # Check if email already exists
        existing_user = db.query(User).filter(User.email == data.email.lower()).first()
        if existing_user:
            logger.warning(f"Registration failed: Email already exists: {data.email}")
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        # Create new user
        user = User(
            id=str(uuid.uuid4()),
            name=data.name,
            email=data.email.lower(),
            dob=data.dob,
            tob=data.tob,
            place_of_birth=data.placeOfBirth,
            lat=data.lat,
            lng=data.lng,
            timezone=data.timezone,
            gender=data.gender,
            language=data.language
        )
        user.password = data.password  # This will hash the password
        
        db.add(user)
        db.commit()
        db.refresh(user)
        
        logger.info(f"User registered successfully: {user.id} - {user.email}")
        
        # Create JWT token
        token = create_token(user.id)
        
        return AuthResponse(
            token=token,
            user=user.to_dict()
        )
    
    except IntegrityError as e:
        db.rollback()
        logger.error(f"Database integrity error during registration: {e}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        logger.error(f"Registration error: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Registration failed: {str(e)}"
        )

@router.post("/login", response_model=AuthResponse)
async def login(data: LoginRequest, db: Session = Depends(get_db)):
    """Login user"""
    try:
        logger.info(f"Login attempt for email: {data.email}")
        user = db.query(User).filter(User.email == data.email.lower()).first()
        
        if not user or not user.verify_password(data.password):
            logger.warning(f"Login failed: Invalid credentials for {data.email}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )
        
        logger.info(f"User logged in successfully: {user.email}")
        token = create_token(user.id)
        
        return AuthResponse(
            token=token,
            user=user.to_dict()
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Login error: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Login failed"
        )

@router.get("/me", response_model=UserResponse)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    """Get current user info"""
    logger.info(f"Fetching current user info: {current_user.email}")
    return current_user.to_dict()

@router.get("/check-availability")
async def check_email_availability(email: str = None, db: Session = Depends(get_db)):
    """Check if email is available for registration"""
    try:
        if not email or not email.strip():
            logger.warning("Email availability check: No email provided")
            raise HTTPException(status_code=400, detail="Email parameter required")
        
        email_clean = email.strip().lower()
        logger.info(f"Checking email availability: {email_clean}")
        existing_user = db.query(User).filter(User.email == email_clean).first()
        
        available = existing_user is None
        response = {
            "available": available,
            "email": email_clean
        }
        logger.info(f"Email {email_clean} available: {available}")
        
        return response
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Email availability check error: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error checking email availability"
        )
