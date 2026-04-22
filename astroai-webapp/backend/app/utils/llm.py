"""
HuggingFace Inference API Integration for AstroAI Chat  
Uses text_generation method which is simple and reliable
"""

import requests
import logging
from config import settings
from typing import Optional

logger = logging.getLogger(__name__)

# Get API token from settings
HF_API_TOKEN = settings.HUGGINGFACE_API_TOKEN
HF_API_URL = "https://api-inference.huggingface.co/models"

# Use a model known to work reliably with the inference API
DEFAULT_MODEL = "gpt2"  # Simple, fast, always available for testing

AVAILABLE_MODELS = {
    "gpt2": "GPT-2 (Reliable)",
    "mistralai/Mistral-7B-Instruct-v0.2": "Mistral",
    "HuggingFaceH4/zephyr-7b-beta": "Zephyr",
}

def get_astrology_response(user_query: str, user_profile: dict, astrology_data: dict = None) -> Optional[str]:
    """Generate astrology response using HuggingFace Inference API"""
    
    if not HF_API_TOKEN:
        logger.warning("⚠️ HUGGINGFACE_API_TOKEN not configured")
        return None
    
    try:
        prompt = build_llm_prompt(user_query, user_profile, astrology_data)
        headers = {"Authorization": f"Bearer {HF_API_TOKEN}"}
        
        logger.info(f"🌐 Calling HuggingFace API with: {DEFAULT_MODEL}")
        
        response = requests.post(
            f"{HF_API_URL}/{DEFAULT_MODEL}",
            headers=headers,
            json={"inputs": prompt},
            timeout=90
        )
        
        logger.info(f"📊 Status: {response.status_code}, Length: {len(response.text)}")
        
        if response.status_code == 200:
            try:
                data = response.json()
                
                # Extract generated text from response
                text = None
                if isinstance(data, list) and len(data) > 0:
                    text = data[0].get("generated_text", "")
                elif isinstance(data, dict):
                    text = data.get("generated_text", "")
                
                if text:
                    text = str(text).strip()
                    # Remove the prompt from the beginning if present
                    if text.startswith(prompt):
                        text = text[len(prompt):].strip()
                    
                    if text and len(text) > 20:
                        logger.info(f"✅ Got response: {len(text)} chars")
                        return text
                    else:
                        logger.warning(f"⚠️ Response too short after processing")
                        
            except ValueError as e:
                logger.error(f"❌ JSON parse error: {e}")
                logger.error(f"Response text: {response.text[:200]}")
        elif response.status_code == 503:
            logger.error("❌ Model service unavailable (503)")
        elif response.status_code == 401:
            logger.error("❌ Unauthorized (401) - Invalid token")
        else:
            logger.error(f"❌ HTTP {response.status_code}")
            
    except requests.exceptions.Timeout:
        logger.error("❌ Request timeout after 90 seconds")
    except Exception as e:
        logger.error(f"❌ Error: {type(e).__name__}: {e}")
    
    return None

def build_llm_prompt(user_query: str, user_profile: dict, astrology_data: dict = None) -> str:
    """Build prompt for text generation"""
    return f"User: {user_query}\nResponse:"

def get_available_models() -> dict:
    return AVAILABLE_MODELS

def set_model(model_name: str):
    global DEFAULT_MODEL
    if model_name in AVAILABLE_MODELS:
        DEFAULT_MODEL = model_name
        logger.info(f"✅ Model: {model_name}")
        return True
    return False

