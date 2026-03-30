@echo off
echo ========================================
echo Starting KYC Fraud Detection System
echo ========================================
echo.
echo IMPORTANT: Before running this script:
echo 1. Update backend\.env with your MySQL password
echo 2. Create database: CREATE DATABASE kyc_db;
echo.
pause

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm run dev"
timeout /t 3

echo Starting ML Service...
start "ML Service" cmd /k "cd ml-service && python app.py"
timeout /t 3

echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo All services started!
echo Backend: http://localhost:5000
echo ML Service: http://localhost:5001
echo Frontend: http://localhost:5173
echo ========================================
