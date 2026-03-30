# AI-Powered KYC Fraud Detection System

A complete web application for AI-based KYC fraud detection using trained models for Aadhaar, PAN, and Passport verification.

## Features

- **User Authentication**: Secure JWT-based authentication
- **Document Classification**: Automatically classifies uploaded documents (Aadhaar/PAN/Passport)
- **Fraud Detection**: Uses GNN models and HOG feature comparison to detect fraudulent documents
- **Verification History**: Track all verification attempts with detailed results
- **Real-time Analysis**: Instant fraud score and similarity metrics

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express + MySQL
- **ML Service**: Python + Flask + PyTorch + TensorFlow
- **Models**: Pre-trained GNN models, TFLite classifier, HOG features

## Project Structure

```
├── backend/              # Node.js API server
├── frontend/             # React application
├── ml-service/           # Python ML service
└── trained-models/
    ├── trained models/   # Pre-trained AI models
    └── notebooks/        # Jupyter notebooks for model training
```

## Setup Instructions

### 1. Prerequisites

- Node.js v18+
- Python 3.9+
- MySQL 8.0+

### 2. Backend Setup

```bash
cd backend
npm install
```

Update `.env` file with your MySQL credentials:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=kyc_db
JWT_SECRET=your_super_secret_key_change_in_production
ML_SERVICE_URL=http://localhost:5001
```

Create MySQL database:
```sql
CREATE DATABASE kyc_db;
```

Then run:
```bash
npm run dev
```

### 3. ML Service Setup

```bash
cd ml-service
pip install -r requirements.txt
python app.py
```

The ML service will run on port 5001.

### 4. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on http://localhost:5173

## Usage

1. Register a new account or login
2. Navigate to "Verify Document"
3. Select document type (Aadhaar/PAN/Passport)
4. Upload document image
5. View verification results with fraud detection analysis
6. Check history for all past verifications

## Models Used

All models are located in `trained-models/trained models/`:

- **kyc_classifier.tflite**: Document classification model
- **aadhaar_gnn_model.pth**: GNN fraud detection for Aadhaar
- **pan_gnn_model.pth**: GNN fraud detection for PAN
- **passport_gnn_model.pth**: GNN fraud detection for Passport
- **aadhaar_master_hog.npy**: HOG features for Aadhaar verification
- **pan_master_hog.npy**: HOG features for PAN verification
- **passport_master_hog.npy**: HOG features for Passport verification

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### KYC Operations (Requires Auth Token)
- `POST /api/kyc/verify` - Upload and verify document
- `GET /api/kyc/history` - Get verification history

### ML Service
- `POST /verify` - Verify document using AI models
- `GET /health` - Health check

## How It Works

1. **Document Upload**: User uploads identity document
2. **Classification**: TFLite model classifies document type
3. **Feature Extraction**: HOG features extracted from image
4. **Similarity Check**: Compared with master HOG features
5. **Fraud Detection**: GNN model predicts fraud probability
6. **Result**: Combined analysis determines if document is genuine or fraudulent

## Security

- JWT-based authentication
- Password hashing with bcrypt
- Secure file upload handling
- Token-based API authorization

## License

This project is dual-licensed:

- **MIT License** - See [LICENSE](LICENSE) file for open-source usage
- **VidZai License** - See [LICENSE-VIDZAI](LICENSE-VIDZAI) file for commercial terms

Copyright (c) 2026 VidZai. All rights reserved.
