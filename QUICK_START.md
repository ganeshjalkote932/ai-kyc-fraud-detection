# Quick Start Guide

## Before You Start

### 1. Update MySQL Password
Open `backend/.env` and change this line:
```
DB_PASSWORD=your_mysql_password
```
Replace `your_mysql_password` with your actual MySQL password.

### 2. Create Database
Open MySQL and run:
```sql
CREATE DATABASE kyc_db;
```

Or if you have MySQL Workbench, create a database named `kyc_db`.

## Start the Application

### Option 1: Automatic (Windows)
Double-click `START_SERVERS.bat`

### Option 2: Manual (3 separate terminals)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - ML Service:**
```bash
cd ml-service
pip install -r requirements.txt
python app.py
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
```

## Access the Application

Open browser: **http://localhost:5173**

## Test the System

1. Click "Register" and create an account
2. Login with your credentials
3. Go to "Verify Document"
4. Select document type (Aadhaar/PAN/Passport)
5. Upload a test image
6. View fraud detection results!

## Troubleshooting

**MySQL Connection Error:**
- Check if MySQL is running
- Verify password in `backend/.env`
- Make sure database `kyc_db` exists

**ML Service Error:**
- Run: `pip install -r requirements.txt` in ml-service folder
- Check if model files exist in `Infosys_AI_KYC_Compliance/trained models/`

**Port Already in Use:**
- Close other applications using ports 5000, 5001, or 5173
