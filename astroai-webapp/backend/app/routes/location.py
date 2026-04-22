from fastapi import APIRouter, HTTPException
from app.schemas.auth import LocationSearchResult

router = APIRouter(prefix="/api/location", tags=["location"])

# Mock location data - in production, use a geocoding API like Nominatim or Google Places
MOCK_LOCATIONS = {
    "ogn": {
        "place_name": "Ognaj, Gujarat, India",
        "latitude": 23.115579,
        "longitude": 72.512124,
        "country": "India"
    },
    "agna": {
        "place_name": "Agna, Gujarat, India",
        "latitude": 23.0667,
        "longitude": 71.9,
        "country": "India"
    },
    "ahmedabad": {
        "place_name": "Ahmedabad, Gujarat, India",
        "latitude": 23.0225,
        "longitude": 72.5714,
        "country": "India"
    },
    "vadodara": {
        "place_name": "Vadodara, Gujarat, India",
        "latitude": 22.3072,
        "longitude": 73.1812,
        "country": "India"
    },
    "surat": {
        "place_name": "Surat, Gujarat, India",
        "latitude": 21.1458,
        "longitude": 72.1937,
        "country": "India"
    },
    "rajkot": {
        "place_name": "Rajkot, Gujarat, India",
        "latitude": 22.3039,
        "longitude": 70.8022,
        "country": "India"
    },
    "jamnagar": {
        "place_name": "Jamnagar, Gujarat, India",
        "latitude": 22.4701,
        "longitude": 70.0673,
        "country": "India"
    },
    "delhi": {
        "place_name": "Delhi, India",
        "latitude": 28.6139,
        "longitude": 77.2090,
        "country": "India"
    },
    "mumbai": {
        "place_name": "Mumbai, Maharashtra, India",
        "latitude": 19.0760,
        "longitude": 72.8777,
        "country": "India"
    },
    "bangalore": {
        "place_name": "Bangalore, Karnataka, India",
        "latitude": 12.9716,
        "longitude": 77.5946,
        "country": "India"
    }
}

@router.get("/search", response_model=list[LocationSearchResult])
async def search_locations(q: str = None):
    """Search for locations by name"""
    if not q or len(q.strip()) < 2:
        raise HTTPException(status_code=400, detail="Search query must be at least 2 characters")
    
    search_term = q.lower().strip()
    results = []
    
    # Search in mock data
    for key, location in MOCK_LOCATIONS.items():
        if search_term in location["place_name"].lower():
            results.append(LocationSearchResult(**location))
    
    # Limit results to 10
    return results[:10] if results else []
