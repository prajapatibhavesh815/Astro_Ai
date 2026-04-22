from sqlalchemy import Column, String, DateTime, Float, Boolean
from sqlalchemy.ext.hybrid import hybrid_property
from datetime import datetime
import bcrypt
from database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    dob = Column(String)  # YYYY-MM-DD
    tob = Column(String)  # Time of birth (HH:mm or "unknown")
    place_of_birth = Column(String)
    lat = Column(Float)
    lng = Column(Float)
    timezone = Column(Float)
    gender = Column(String)
    language = Column(String, default="en")
    sun_sign = Column(String, nullable=True)
    moon_sign = Column(String, nullable=True)
    rising_sign = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    @hybrid_property
    def password(self):
        return self.password_hash
    
    @password.setter
    def password(self, value):
        self.password_hash = bcrypt.hashpw(value.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    
    def verify_password(self, password):
        return bcrypt.checkpw(password.encode('utf-8'), self.password_hash.encode('utf-8'))
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'dob': self.dob,
            'tob': self.tob,
            'placeOfBirth': self.place_of_birth,
            'lat': self.lat,
            'lng': self.lng,
            'timezone': self.timezone,
            'gender': self.gender,
            'language': self.language,
            'sunSign': self.sun_sign,
            'moonSign': self.moon_sign,
            'risingSign': self.rising_sign,
            'createdAt': self.created_at.isoformat() if self.created_at else None,
        }
