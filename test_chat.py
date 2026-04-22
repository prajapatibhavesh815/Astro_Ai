#!/usr/bin/env python3
import requests
import json

# Register
reg_data = {
    'name': 'Test User 2',
    'email': 'testuser2@test.com',
    'password': 'test12345',
    'dob': '1995-05-15',
    'tob': '14:30',
    'placeOfBirth': 'Mumbai',
    'lat': 19.0760,
    'lng': 72.8777,
    'timezone': 5.5,
    'gender': 'M',
    'language': 'en'
}

try:
    print("[*] Registering...", flush=True)
    r = requests.post('http://localhost:8001/api/auth/register', json=reg_data, timeout=10)
    if r.status_code == 200:
        token = r.json()['token']
        print(f'✅ Registered, token received', flush=True)
        
        # Chat message
        print("[*] Sending chat message...", flush=True)
        chat_data = {'message': 'What is my zodiac sign?'}
        cr = requests.post('http://localhost:8001/api/chat/message', json=chat_data, headers={'Authorization': f'Bearer {token}'}, timeout=30)
        if cr.status_code == 200:
            resp = cr.json()
            msg = resp.get("message", "No message")
            print(f'✅ Chat response (length {len(msg)}): {msg[:150]}...', flush=True)
        else:
            print(f'❌ Chat failed: {cr.status_code}', flush=True)
            print(f'Response: {cr.text[:200]}', flush=True)
    else:
        print(f'❌ Register failed: {r.status_code}', flush=True)
        print(f'Response: {r.text[:200]}', flush=True)
except Exception as e:
    print(f'❌ Error: {e}', flush=True)
    import traceback
    traceback.print_exc()
