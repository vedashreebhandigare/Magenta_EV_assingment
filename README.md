# Student Management System

A full-stack web application with user authentication and student record management built using React and FastAPI.

## Tech Stack

### Frontend
- React 18
- Tailwind CSS
- Framer Motion
- Vite

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication (python-jose)
- Password Hashing (passlib + bcrypt)

## Project Structure

```
├── backend/
│   ├── main.py          # FastAPI application and endpoints
│   ├── auth.py          # Authentication utilities (JWT, password hashing)
│   ├── database.py      # Database configuration
│   ├── models.py        # SQLAlchemy models
│   └── schemas.py       # Pydantic schemas
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx    # Login and Signup page
│   │   │   └── Dashboard.jsx    # Student management dashboard
│   │   └── App.jsx              # Main application component
│   └── package.json
```

## Prerequisites

- Python 3.9 or higher
- Node.js 16 or higher
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Create a virtual environment:
   ```
   python -m venv venv
   ```

3. Activate the virtual environment:
   - Windows:
     ```
     venv\Scripts\activate
     ```
   - Linux/Mac:
     ```
     source venv/bin/activate
     ```

4. Install dependencies:
   ```
   pip install fastapi uvicorn sqlalchemy python-jose passlib bcrypt python-multipart
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

## Running the Application

### Start Backend Server

From the backend directory:
```
uvicorn main:app --port 8001
```

The API will be available at `http://localhost:8001`

### Start Frontend Server

From the frontend directory:
```
npm run dev
```

The application will be available at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /signup | Register a new user |
| POST | /login | Authenticate user and receive JWT token |
| GET | /students | Retrieve all students |
| POST | /students | Create a new student |
| PUT | /students/{id} | Update a student |
| DELETE | /students/{id} | Delete a student |

## Features

- User registration and login with JWT authentication
- Password hashing using bcrypt
- Protected dashboard accessible only after authentication
- Full CRUD operations for student records
- Responsive UI with animated transitions

## Usage

1. Start both backend and frontend servers
2. Open `http://localhost:5173` in your browser
3. Register a new account or login with existing credentials
4. Access the dashboard to manage student records
