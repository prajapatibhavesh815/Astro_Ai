from datetime import datetime
import logging

logger = logging.getLogger(__name__)

# Zodiac signs with date ranges
ZODIAC_SIGNS = [
    {"name": "Aries", "start_month": 3, "start_day": 21, "end_month": 4, "end_day": 19},
    {"name": "Taurus", "start_month": 4, "start_day": 20, "end_month": 5, "end_day": 20},
    {"name": "Gemini", "start_month": 5, "start_day": 21, "end_month": 6, "end_day": 20},
    {"name": "Cancer", "start_month": 6, "start_day": 21, "end_month": 7, "end_day": 22},
    {"name": "Leo", "start_month": 7, "start_day": 23, "end_month": 8, "end_day": 22},
    {"name": "Virgo", "start_month": 8, "start_day": 23, "end_month": 9, "end_day": 22},
    {"name": "Libra", "start_month": 9, "start_day": 23, "end_month": 10, "end_day": 22},
    {"name": "Scorpio", "start_month": 10, "start_day": 23, "end_month": 11, "end_day": 21},
    {"name": "Sagittarius", "start_month": 11, "start_day": 22, "end_month": 12, "end_day": 21},
    {"name": "Capricorn", "start_month": 12, "start_day": 22, "end_month": 1, "end_day": 19},
    {"name": "Aquarius", "start_month": 1, "start_day": 20, "end_month": 2, "end_day": 18},
    {"name": "Pisces", "start_month": 2, "start_day": 19, "end_month": 3, "end_day": 20},
]

# Astrology descriptions
SIGN_TRAITS = {
    "Aries": {
        "element": "Fire",
        "ruling_planet": "Mars",
        "traits": "Courageous, energetic, passionate, determined",
        "strength": "Leadership, initiative, confidence",
        "weakness": "Impatience, impulsiveness",
        "lucky_day": "Tuesday",
        "lucky_color": "Red"
    },
    "Taurus": {
        "element": "Earth",
        "ruling_planet": "Venus",
        "traits": "Stable, reliable, devoted, practical",
        "strength": "Dedication, loyalty, patience",
        "weakness": "Stubbornness, materialistic",
        "lucky_day": "Friday",
        "lucky_color": "Green"
    },
    "Gemini": {
        "element": "Air",
        "ruling_planet": "Mercury",
        "traits": "Communicative, intelligent, adaptable, curious",
        "strength": "Communication, versatility, intelligence",
        "weakness": "Restlessness, inconsistency",
        "lucky_day": "Wednesday",
        "lucky_color": "Yellow"
    },
    "Cancer": {
        "element": "Water",
        "ruling_planet": "Moon",
        "traits": "Intuitive, emotional, protective, nurturing",
        "strength": "Empathy, intuition, loyalty",
        "weakness": "Over-sensitivity, moodiness",
        "lucky_day": "Monday",
        "lucky_color": "Silver"
    },
    "Leo": {
        "element": "Fire",
        "ruling_planet": "Sun",
        "traits": "Proud, generous, creative, charismatic",
        "strength": "Creativity, generosity, leadership",
        "weakness": "Pride, arrogance",
        "lucky_day": "Sunday",
        "lucky_color": "Gold"
    },
    "Virgo": {
        "element": "Earth",
        "ruling_planet": "Mercury",
        "traits": "Analytical, practical, modest, hardworking",
        "strength": "Analysis, reliability, humility",
        "weakness": "Perfectionism, overly critical",
        "lucky_day": "Wednesday",
        "lucky_color": "Green"
    },
    "Libra": {
        "element": "Air",
        "ruling_planet": "Venus",
        "traits": "Diplomatic, fair, social, balanced",
        "strength": "Fairness, diplomacy, charm",
        "weakness": "Indecisiveness, people-pleasing",
        "lucky_day": "Friday",
        "lucky_color": "Blue"
    },
    "Scorpio": {
        "element": "Water",
        "ruling_planet": "Pluto",
        "traits": "Determined, secretive, passionate, powerful",
        "strength": "Determination, intuition, power",
        "weakness": "Jealousy, secrecy",
        "lucky_day": "Tuesday",
        "lucky_color": "Red"
    },
    "Sagittarius": {
        "element": "Fire",
        "ruling_planet": "Jupiter",
        "traits": "Optimistic, adventurous, honest, philosophical",
        "strength": "Optimism, honesty, adventure",
        "weakness": "Overconfidence, tactlessness",
        "lucky_day": "Thursday",
        "lucky_color": "Purple"
    },
    "Capricorn": {
        "element": "Earth",
        "ruling_planet": "Saturn",
        "traits": "Responsible, disciplined, ambitious, practical",
        "strength": "Ambition, responsibility, discipline",
        "weakness": "Pessimism, coldness",
        "lucky_day": "Saturday",
        "lucky_color": "Brown"
    },
    "Aquarius": {
        "element": "Air",
        "ruling_planet": "Uranus",
        "traits": "Innovative, independent, humanitarian, eccentric",
        "strength": "Innovation, independence, vision",
        "weakness": "Detachment, unpredictability",
        "lucky_day": "Saturday",
        "lucky_color": "Blue"
    },
    "Pisces": {
        "element": "Water",
        "ruling_planet": "Neptune",
        "traits": "Compassionate, intuitive, artistic, gentle",
        "strength": "Compassion, intuition, creativity",
        "weakness": "Over-idealistic, escapist",
        "lucky_day": "Thursday",
        "lucky_color": "Sea Green"
    }
}

def calculate_sun_sign(dob_str: str) -> str:
    """Calculate sun sign from date of birth (YYYY-MM-DD)"""
    try:
        dob = datetime.strptime(dob_str, "%Y-%m-%d")
        month = dob.month
        day = dob.day
        
        for sign in ZODIAC_SIGNS:
            # Handle signs that wrap around year boundary
            if sign["end_month"] < sign["start_month"]:
                if month == sign["start_month"] and day >= sign["start_day"]:
                    return sign["name"]
                elif month == sign["end_month"] and day <= sign["end_day"]:
                    return sign["name"]
            else:
                if (month == sign["start_month"] and day >= sign["start_day"]) or \
                   (month == sign["end_month"] and day <= sign["end_day"]):
                    return sign["name"]
        
        return "Unknown"
    except Exception as e:
        logger.error(f"Error calculating sun sign: {e}")
        return "Unknown"

def calculate_moon_sign(dob_str: str, tob_str: str, lat: float, lng: float) -> str:
    """
    Calculate moon sign from birth details
    Note: This is a simplified calculation. Accurate calculation requires ephemeris data.
    """
    try:
        # If time is unknown, return "Unknown"
        if tob_str.lower() == "unknown" or not tob_str:
            return "Unknown"
        
        dob = datetime.strptime(dob_str, "%Y-%m-%d")
        time_parts = tob_str.split(":")
        hour = int(time_parts[0])
        minute = int(time_parts[1]) if len(time_parts) > 1 else 0
        
        # Create datetime with time
        birth_time = dob.replace(hour=hour, minute=minute)
        
        # Simplified moon sign calculation based on day of month and hour
        # For more accuracy, use PySwissEph
        day_of_month = dob.day
        hour_value = hour + minute / 60
        
        # Moon completes cycle roughly every 29.5 days
        # Each sign gets ~2.46 days
        moon_index = int((day_of_month + hour_value / 24) * 12 / 29.5) % 12
        
        return ZODIAC_SIGNS[moon_index]["name"]
    except Exception as e:
        logger.error(f"Error calculating moon sign: {e}")
        return "Unknown"

def calculate_rising_sign(dob_str: str, tob_str: str, lat: float, lng: float) -> str:
    """
    Calculate rising sign (Ascendant) from birth details
    Note: This is a simplified calculation. Accurate calculation requires ephemeris data.
    """
    try:
        # If time is unknown, return "Unknown"
        if tob_str.lower() == "unknown" or not tob_str:
            return "Unknown"
        
        dob = datetime.strptime(dob_str, "%Y-%m-%d")
        time_parts = tob_str.split(":")
        hour = int(time_parts[0])
        minute = int(time_parts[1]) if len(time_parts) > 1 else 0
        
        # Simplified ascendant calculation
        # Each sign roughly corresponds to 2 hours passing through
        # Plus adjustment for latitude
        hour_value = hour + minute / 60
        lat_factor = lat / 90  # Normalize latitude
        
        # Calculate based on local sidereal time approximation
        lhr = (hour_value + lng / 15) % 24  # Local hour angle
        asc_index = int((lhr / 2) % 12)
        
        return ZODIAC_SIGNS[asc_index]["name"]
    except Exception as e:
        logger.error(f"Error calculating rising sign: {e}")
        return "Unknown"

def get_horoscope(sun_sign: str, period: str = "daily") -> dict:
    """Get horoscope prediction for a sign"""
    horoscopes = {
        "daily": {
            "Aries": "A powerful day awaits you. Your leadership will shine. Take charge of projects.",
            "Taurus": "Stability in relationships. Financial opportunities arise. Move with caution.",
            "Gemini": "Communication flows freely. Networking brings benefits. Share your ideas.",
            "Cancer": "Emotional clarity today. Family matters improve. Trust your intuition.",
            "Leo": "Creative energy peaks. Success in endeavors. Shine brightly today.",
            "Virgo": "Attention to detail pays off. Work progresses smoothly. Stay organized.",
            "Libra": "Social activities bring joy. Balance achieved. Harmony in relationships.",
            "Scorpio": "Transformation begins. Power increases. Trust the process of change.",
            "Sagittarius": "Adventure calls. New opportunities appear. Expand your horizons.",
            "Capricorn": "Hard work yields results. Ambition drives you forward. Stay determined.",
            "Aquarius": "Innovation flourishes. Unique ideas gain traction. Think differently.",
            "Pisces": "Creativity blossoms. Compassion guides you. Trust dreams and intuition."
        },
        "weekly": {
            "Aries": "This week brings growth and new challenges. Stand firm in your convictions.",
            "Taurus": "A week of progress. Focus on goals. Stability increases gradually.",
            "Gemini": "Dynamic week ahead. Communication is key. Connections deepen.",
            "Cancer": "Emotional week. Family bonds strengthen. Self-care is important.",
            "Leo": "Success week incoming. Recognition comes your way. Celebrate achievements.",
            "Virgo": "Productive week. Tasks complete efficiently. Details matter.",
            "Libra": "Harmonious week. Relationships flourish. Balance is achieved.",
            "Scorpio": "Powerful week. Transformation accelerates. Embrace change.",
            "Sagittarius": "Expansive week. Learning and growth. Adventure awaits.",
            "Capricorn": "Achievement week. Hard work recognized. Progress is real.",
            "Aquarius": "Innovative week. New ideas emerge. Forward-thinking prevails.",
            "Pisces": "Creative week. Intuition guides. Dreams become clearer."
        },
        "monthly": {
            "Aries": "A month of leadership opportunities. Make bold decisions. Success awaits.",
            "Taurus": "Month of stability and progress. Financial gains possible. Build foundations.",
            "Gemini": "Communication month. Share your gifts. Network actively.",
            "Cancer": "Family and home focus. Emotional growth. Nurture relationships.",
            "Leo": "Spotlight month. Recognition increases. Bold actions succeed.",
            "Virgo": "Work-focused month. Efficiency improves. Details create success.",
            "Libra": "Social and love month. Relationships deepen. Balance is key.",
            "Scorpio": "Transformation month. Deep changes occur. Power increases.",
            "Sagittarius": "Growth and expansion month. Learn and discover. Adventure unfolds.",
            "Capricorn": "Achievement month. Goals materialize. Ambition is rewarded.",
            "Aquarius": "Innovation month. Ideas flourish. Change brings good.",
            "Pisces": "Creativity month. Dreams manifest. Intuition is strong."
        }
    }
    
    period = period.lower() if period else "daily"
    if period not in horoscopes:
        period = "daily"
    
    horoscope_msg = horoscopes[period].get(sun_sign, "Focus on growth and positive energy.")
    
    return {
        "sun_sign": sun_sign,
        "period": period,
        "horoscope": horoscope_msg,
        "date": datetime.now().isoformat()
    }

def get_sign_traits(sun_sign: str) -> dict:
    """Get personality traits for a sign"""
    return SIGN_TRAITS.get(sun_sign, {})

def get_compatibility(sign1: str, sign2: str) -> dict:
    """Calculate compatibility between two signs"""
    # Simplified compatibility matrix
    same_element_bonus = 30
    
    # Get elements
    def get_element(sign):
        for s in ZODIAC_SIGNS:
            if s["name"] == sign:
                return SIGN_TRAITS[sign]["element"]
        return None
    
    element1 = get_element(sign1)
    element2 = get_element(sign2)
    
    # Base compatibility
    if element1 == element2:
        compatibility = 70 + same_element_bonus
    elif (element1 in ["Fire", "Air"] and element2 in ["Fire", "Air"]) or \
         (element1 in ["Water", "Earth"] and element2 in ["Water", "Earth"]):
        compatibility = 65
    else:
        compatibility = 50
    
    if compatibility > 100:
        compatibility = 98
    
    return {
        "sign1": sign1,
        "sign2": sign2,
        "compatibility_percentage": compatibility,
        "element1": element1,
        "element2": element2,
        "summary": f"{sign1} and {sign2} have {compatibility}% compatibility."
    }
