from fastapi import APIRouter, Depends, HTTPException, status, Header
from sqlalchemy.orm import Session
from database import get_db
from app.models.user import User
from app.utils.jwt import decode_token
from app.utils.astrology import (
    calculate_sun_sign, calculate_moon_sign, calculate_rising_sign,
    get_horoscope, get_sign_traits, get_compatibility, SIGN_TRAITS
)
from app.utils.llm import get_astrology_response
from pydantic import BaseModel
from typing import Optional
import logging
from datetime import datetime
import uuid

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/chat", tags=["chat"])

class ChatMessage(BaseModel):
    message: str
    topic: str = "general"
    chatId: Optional[str] = None

class ChatResponse(BaseModel):
    message: str
    chatId: str
    messageId: str
    remaining: int = 999
    astrology_data: Optional[dict] = None

def get_current_user(authorization: str = Header(None), db: Session = Depends(get_db)):
    """Extract current user from JWT token"""
    try:
        if not authorization:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Authorization header required"
            )
        
        parts = authorization.split()
        if len(parts) != 2 or parts[0].lower() != "bearer":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authorization header"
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
        logger.error(f"Token validation error: {e}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )

def process_astrology_query(message: str, user: User) -> tuple[str, dict]:
    """Process astrology-related queries using Llama 2"""
    
    message_lower = message.lower()
    astrology_data = {}
    response = ""
    
    # Calculate sun sign if not already calculated
    if not user.sun_sign:
        sun_sign = calculate_sun_sign(user.dob)
        if sun_sign != "Unknown":
            user.sun_sign = sun_sign
    
    sun_sign = user.sun_sign or calculate_sun_sign(user.dob)
    moon_sign = user.moon_sign or calculate_moon_sign(user.dob, user.tob, user.lat, user.lng)
    rising_sign = user.rising_sign or calculate_rising_sign(user.dob, user.tob, user.lat, user.lng)
    
    # Query: "chart", "profile", "sign", "zodiac" - Show full astrology profile
    if any(word in message_lower for word in ["chart", "profile", "tell me about", "sign", "zodiac", "राशि", "rashi", "मेरा"]):
        traits = get_sign_traits(sun_sign)
        daily_horoscope = get_horoscope(sun_sign, "daily")
        
        astrology_data = {
            "sun_sign": sun_sign,
            "moon_sign": moon_sign,
            "rising_sign": rising_sign,
            "traits": traits,
            "horoscope": daily_horoscope
        }
    
    # Query: horoscope predictions
    elif any(word in message_lower for word in ["horoscope", "prediction", "forecast", "भविष्यवाणी", "भविष्य", "आने वाला"]):
        # Determine period
        period = "daily"
        if any(word in message_lower for word in ["week", "weekly", "साप्ताहिक"]):
            period = "weekly"
        elif any(word in message_lower for word in ["month", "monthly", "मासिक", "आने वाले महीने"]):
            period = "monthly"
        
        horoscope = get_horoscope(sun_sign, period)
        astrology_data = horoscope
    
    # Query: compatibility & relationships
    elif any(word in message_lower for word in ["compatibility", "compatible", "relationship", "match", "partner", "संगति"]):
        # Try to extract another sign from message
        other_sign = None
        for sign in SIGN_TRAITS.keys():
            if sign.lower() in message_lower:
                other_sign = sign
                break
        
        if other_sign:
            compatibility = get_compatibility(sun_sign, other_sign)
            astrology_data = compatibility
    
    # Build user profile for LLM
    user_profile = {
        "name": user.name,
        "sun_sign": sun_sign,
        "moon_sign": moon_sign,
        "rising_sign": rising_sign
    }
    
    # Try to use Llama 2 for response generation
    llm_response = get_astrology_response(message, user_profile, astrology_data)
    
    if llm_response:
        response = llm_response
        logger.info(f"✅ Used HuggingFace AI for response")
    else:
        # Fallback to keyword-based responses if HuggingFace API is not available
        logger.info(f"⚠️ HuggingFace API not available, using fallback responses")
        response = generate_fallback_response(message, user, sun_sign, moon_sign, rising_sign, astrology_data)
    
    return response, astrology_data

def generate_fallback_response(message: str, user: User, sun_sign: str, moon_sign: str, rising_sign: str, astrology_data: dict) -> str:
    """Fallback response generator when HuggingFace API is not available"""
    
    message_lower = message.lower()
    
    # Query: "chart", "profile", "sign", "zodiac"
    if any(word in message_lower for word in ["chart", "profile", "tell me about", "sign", "zodiac", "राशि", "rashi", "मेरा"]):
        traits = get_sign_traits(sun_sign)
        
        return f"""🌟 आपकी राशिफल (Your Birth Chart):

☀️ Sun Sign: {sun_sign} (आपकी मूल राशि)
🌙 Moon Sign: {moon_sign} (मानसिक प्रकृति)
↑ Rising Sign: {rising_sign} (व्यक्तित्व)

📊 {sun_sign} की विशेषताएं:
• Element: {traits.get('element', 'N/A')}
• Ruling Planet: {traits.get('ruling_planet', 'N/A')}
• Character: {traits.get('traits', 'N/A')}
• Strengths: {traits.get('strength', 'N/A')}
• Areas to Develop: {traits.get('weakness', 'N/A')}
• Lucky Day: {traits.get('lucky_day', 'N/A')}
• Lucky Color: {traits.get('lucky_color', 'N/A')}"""
    
    # Query: horoscope predictions
    elif any(word in message_lower for word in ["horoscope", "prediction", "forecast", "भविष्यवाणी", "भविष्य"]):
        if astrology_data:
            horoscope_text = astrology_data.get("horoscope", "Check back soon for updates!")
            period = astrology_data.get("period", "daily").upper()
            return f"""🔮 {period} HOROSCOPE for {sun_sign}:

{horoscope_text}

💫 Trust in cosmic timing and embrace the journey ahead."""
        else:
            return "📅 Could not generate horoscope at this time. Please try again."
    
    # Query: compatibility
    elif any(word in message_lower for word in ["compatibility", "compatible", "relationship", "match", "partner"]):
        if astrology_data and "compatibility_percentage" in astrology_data:
            other_sign = astrology_data.get("sign2", "unknown sign")
            compat = astrology_data.get("compatibility_percentage", "N/A")
            return f"""💕 COMPATIBILITY with {other_sign}:

{sun_sign} & {other_sign} have {compat}% compatibility.

{astrology_data.get('summary', 'This is an interesting pairing!')}

💡 Focus on mutual respect and understanding."""
        else:
            return "💕 Please specify another zodiac sign for compatibility check (e.g., 'Compatibility with Leo')"
    
    # Default response
    else:
        traits = get_sign_traits(sun_sign)
        
        return f"""🌙 AstroAI - Your Vedic Astrology Guide

नमस्ते {user.name or 'Friend'}! 👋

Your Astrological Profile:
☀️ Sun Sign: {sun_sign}
🌙 Moon Sign: {moon_sign}
↑ Rising Sign: {rising_sign}

💫 {traits.get('traits', 'A unique personality')}

What would you like to know?
• "What is my chart?" - Full birth chart analysis
• "Daily horoscope" - Today's cosmic forecast  
• "Weekly prediction" - Week's guidance
• "Compatibility with [Sign]" - Love compatibility

🌟 Ask me anything about astrology!"""

@router.post("/message", response_model=ChatResponse)
async def chat_message(msg: ChatMessage, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Send a message to AstroAI chat"""
    try:
        logger.info(f"Chat message from {current_user.email}: {msg.message}")
        
        # Generate IDs
        chat_id = msg.chatId or str(uuid.uuid4())
        message_id = str(uuid.uuid4())
        
        # Process the message
        response_text, astrology_data = process_astrology_query(msg.message, current_user)
        
        # Calculate remaining messages (for free users, 3 per day)
        remaining = 999  # Default for premium or logged-in users
        
        return ChatResponse(
            message=response_text,
            astrology_data=astrology_data,
            chatId=chat_id,
            messageId=message_id,
            remaining=remaining
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Chat error: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Chat processing failed"
        )

@router.get("/astrology/profile")
async def get_astrology_profile(current_user: User = Depends(get_current_user)):
    """Get complete astrology profile"""
    try:
        # Calculate signs if not already calculated
        sun_sign = current_user.sun_sign or calculate_sun_sign(current_user.dob)
        moon_sign = current_user.moon_sign or calculate_moon_sign(
            current_user.dob, current_user.tob, current_user.lat, current_user.lng
        )
        rising_sign = current_user.rising_sign or calculate_rising_sign(
            current_user.dob, current_user.tob, current_user.lat, current_user.lng
        )
        
        # Get horoscopes for all periods
        daily_horoscope = get_horoscope(sun_sign, "daily")
        weekly_horoscope = get_horoscope(sun_sign, "weekly")
        monthly_horoscope = get_horoscope(sun_sign, "monthly")
        
        traits = get_sign_traits(sun_sign)
        
        return {
            "user": {
                "name": current_user.name,
                "email": current_user.email,
                "dob": current_user.dob,
                "tob": current_user.tob,
                "place_of_birth": current_user.place_of_birth
            },
            "astrological_signs": {
                "sun_sign": sun_sign,
                "moon_sign": moon_sign,
                "rising_sign": rising_sign
            },
            "traits": traits,
            "horoscopes": {
                "daily": daily_horoscope,
                "weekly": weekly_horoscope,
                "monthly": monthly_horoscope
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Astrology profile error: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch astrology profile"
        )

@router.get("/astrology/compatibility/{other_sign}")
async def check_compatibility(other_sign: str, current_user: User = Depends(get_current_user)):
    """Check compatibility with another sign"""
    try:
        sun_sign = current_user.sun_sign or calculate_sun_sign(current_user.dob)
        
        if other_sign not in SIGN_TRAITS:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Invalid sign. Must be one of: {', '.join(SIGN_TRAITS.keys())}"
            )
        
        compatibility = get_compatibility(sun_sign, other_sign)
        
        return compatibility
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Compatibility check error: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to check compatibility"
        )
