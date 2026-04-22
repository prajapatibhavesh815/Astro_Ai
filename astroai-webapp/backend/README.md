# Backend Setup Instructions

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a Python virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
   - On Windows:
   ```bash
   venv\Scripts\activate
   ```
   - On macOS/Linux:
   ```bash
   source venv/bin/activate
   ```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Backend

Start the FastAPI development server:
```bash
python main.py
```

Or using uvicorn directly:
```bash
uvicorn main:app --reload --port 8000
```

The API will be available at:
- API: http://localhost:8000
- Docs: http://localhost:8000/docs (Swagger UI)
- ReDoc: http://localhost:8000/redoc

## Environment Variables

The `.env` file contains:
- `DATABASE_URL`: SQLite database location
- `SECRET_KEY`: JWT secret key (change in production!)
- `JWT_ALGORITHM`: Algorithm for JWT encoding
- `JWT_EXPIRATION_HOURS`: Token expiration time
- `ENVIRONMENT`: Development/Production mode

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `GET /api/auth/check-availability?email=...` - Check email availability

### Location
- `GET /api/location/search?q=...` - Search locations

## Frontend Configuration

Update `frontend/src/utils/api.js` to point to your backend:
```javascript
const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  timeout: 30000
});
```

Or use Vite proxy in `vite.config.js`:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8000',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, '/api')
  }
}
```
