from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from database import Base, engine
from app.routes import auth, location, kundli, chat
import logging

# Setup logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create database tables
try:
    Base.metadata.create_all(bind=engine)
    logger.info("✓ Database tables created successfully")
except Exception as e:
    logger.error(f"✗ Error creating database tables: {e}")

app = FastAPI(
    title="AstroAI API",
    description="Backend API for AstroAI web application with advanced astrology calculations",
    version="1.0.0"
)

# Exception handler for all exceptions
@app.exception_handler(Exception)
async def general_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"detail": "Internal server error"},
    )

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(location.router)
app.include_router(kundli.router)
app.include_router(chat.router)

@app.get("/")
def read_root():
    return {
        "message": "Welcome to AstroAI API",
        "version": "1.0.0",
        "docs": "/docs",
        "redoc": "/redoc",
        "features": ["Authentication", "Astrology Calculations", "AI Chat", "Kundli Generation"]
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    logger.info("🚀 Starting AstroAI Backend on http://0.0.0.0:8001")
    logger.info("📚 API Docs: http://localhost:8001/docs")
    logger.info("✨ Features: Authentication, Astrology, Chat, Kundli")
    uvicorn.run(app, host="0.0.0.0", port=8001)
