# How to Run the KYC Fraud Detection Project

## Prerequisites Setup

### 1. MySQL Setup
Make sure MySQL is installed and running on your system.

Create the database:
```sql
CREATE DATABASE kyc_db;
```

### 2. Update MySQL Credentials
Edit `backend/.env` file and update with YOUR MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_ACTUAL_MYSQL_PASSWORD
DB_NAME=kyc_db
```

## Running the Project (3 Terminals)

### Terminal 1: Backend Server
```bash
cd backend
npm install
npm run dev
```
Backend will run on http://localhost:5000

### Terminal 2: ML Service
```bash
cd ml-service
pip install -r requirements.txt
python app.py
```
ML Service will run on http://localhost:5001

### Terminal 3: Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend will run on http://localhost:5173

## Access the Application

Open your browser and go to: http://localhost:5173

1. Register a new account
2. Login
3. Upload a document (Aadhaar/PAN/Passport)
4. View fraud detection results

## Troubleshooting

### MySQL Connection Error
- Make sure MySQL service is running
- Verify credentials in backend/.env
- Check if database 'kyc_db' exists

### Port Already in Use
- Kill the process using the port or change port in config files

### ML Service Error
- Make sure Python 3.9+ is installed
- Install all requirements: `pip install -r requirements.txt`
- Verify model files exist in `Infosys_AI_KYC_Compliance/trained models/`
