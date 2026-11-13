# ResaleIQ Backend

This is the FastAPI backend for the ResaleIQ platform. It uses PostgreSQL as the database.

## Prerequisites

- Python 3.9+
- PostgreSQL server running

## Setup Instructions

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure the Database:**
   - Ensure your PostgreSQL server is running.
   - Create a database named `resaleiq` (or change the name in the `.env` file).
   - Update the `DATABASE_URL` in the `backend/.env` file with your PostgreSQL credentials. By default, it's set to:
     `postgresql://postgres:postgres@localhost:5432/resaleiq`

5. **Run the server:**
   ```bash
   uvicorn app.main:app --reload
   ```
   The server will start at `http://localhost:8000`.
   You can view the interactive API documentation at `http://localhost:8000/docs`.

## Example API Requests

### 1. Health Check
```bash
curl -X GET "http://localhost:8000/health"
```

### 2. Register a new user
```bash
curl -X POST "http://localhost:8000/api/auth/register" \
     -H "Content-Type: application/json" \
     -d '{"name": "Test User", "email": "test@example.com", "password": "securepassword123"}'
```

### 3. Login to get Access Token
Note: The login endpoint expects form data (`application/x-www-form-urlencoded`), not JSON, per the OAuth2 specification used by FastAPI.
```bash
curl -X POST "http://localhost:8000/api/auth/login" \
     -H "Content-Type: application/x-www-form-urlencoded" \
     -d "username=test@example.com&password=securepassword123"
```
*(This will return a JSON object with `access_token`)*

### 4. Get Current User Profile (Protected Route)
Replace `<YOUR_ACCESS_TOKEN>` with the token received from the login step.
```bash
curl -X GET "http://localhost:8000/api/users/me" \
     -H "Authorization: Bearer <YOUR_ACCESS_TOKEN>"
```
