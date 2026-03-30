# Quick Setup Guide

## Step-by-Step Installation

### 1. Setup MySQL Database

Make sure MySQL is installed and running.

Create the database:
```sql
CREATE DATABASE kyc_db;
```

Update `backend/.env` with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=kyc_db
```

### 2. Setup Backend

```bash
cd backend
npm install
npm run dev
```

Backend will run on http://localhost:5000

### 3. Setup ML Service

```bash
cd ml-service
pip install -r requirements.txt
python app.py
```

ML Service will run on http://localhost:5001

### 4. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on http://localhost:5173

### 5. Test the Application

1. Open http://localhost:5173
2. Register a new account
3. Login with your credentials
4. Upload a test document (Aadhaar/PAN/Passport)
5. View verification results

## Troubleshooting

### MySQL Connection Error
- Ensure MySQL is running
- Verify credentials in `backend/.env`
- Make sure database `kyc_db` exists

### ML Service Error
- Check Python version: `python --version` (should be 3.9+)
- Install dependencies: `pip install -r requirements.txt`
- Verify model files exist in `Infosys_AI_KYC_Compliance/trained models/`

### Port Already in Use
- Backend: Change PORT in `backend/.env`
- Frontend: Change port in `frontend/vite.config.js`
- ML Service: Change port in `ml-service/app.py` and update `backend/.env`

## Testing with Sample Documents

For testing, you can use sample Aadhaar, PAN, or Passport images. The system will:
- Classify the document type
- Extract features
- Compare with master templates
- Detect potential fraud
- Provide detailed analysis

## Production Deployment

1. Change JWT_SECRET in backend/.env
2. Use production MongoDB URI
3. Build frontend: `npm run build`
4. Deploy ML service with gunicorn
5. Use environment variables for all secrets
