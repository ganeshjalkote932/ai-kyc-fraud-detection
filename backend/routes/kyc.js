import express from 'express';
import multer from 'multer';
import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import { authMiddleware } from '../middleware/auth.js';
import db from '../config/database.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage });

router.post('/verify', authMiddleware, upload.single('document'), async (req, res) => {
  try {
    const { documentType } = req.body;
    const documentPath = req.file.path;

    const formData = new FormData();
    formData.append('file', fs.createReadStream(documentPath));
    formData.append('document_type', documentType);

    const mlResponse = await axios.post(
      `${process.env.ML_SERVICE_URL}/verify`,
      formData,
      { headers: formData.getHeaders() }
    );

    const status = mlResponse.data.fraudDetected ? 'rejected' : 'verified';
    const [result] = await db.query(
      `INSERT INTO kyc_records (user_id, document_type, document_path, status, fraud_score, fraud_detected, verification_details)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        req.userId,
        documentType,
        documentPath,
        status,
        mlResponse.data.fraudScore,
        mlResponse.data.fraudDetected,
        JSON.stringify(mlResponse.data)
      ]
    );

    const [records] = await db.query('SELECT * FROM kyc_records WHERE id = ?', [result.insertId]);
    res.json(records[0]);
  } catch (error) {
    res.status(500).json({ message: 'Verification failed', error: error.message });
  }
});

router.get('/history', authMiddleware, async (req, res) => {
  try {
    const [history] = await db.query(
      'SELECT * FROM kyc_records WHERE user_id = ? ORDER BY created_at DESC',
      [req.userId]
    );
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch history', error: error.message });
  }
});

export default router;
