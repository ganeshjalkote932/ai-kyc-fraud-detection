import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Verify() {
  const [file, setFile] = useState(null)
  const [documentType, setDocumentType] = useState('aadhaar')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [preview, setPreview] = useState(null)
  const navigate = useNavigate()

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    setFile(selectedFile)
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!file) return

    setLoading(true)
    const formData = new FormData()
    formData.append('document', file)
    formData.append('documentType', documentType)

    try {
      const token = localStorage.getItem('token')
      const res = await axios.post('http://localhost:5000/api/kyc/verify', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      })
      setResult(res.data)
    } catch (err) {
      alert(err.response?.data?.message || 'Verification failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>AI KYC Fraud Detection</h1>
        <div className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/verify">Verify Document</Link>
          <Link to="/history">History</Link>
        </div>
      </nav>

      <div className="verify-container">
        <h2>Document Verification</h2>
        
        <form onSubmit={handleSubmit} className="verify-form">
          <div className="form-group">
            <label>Document Type</label>
            <select value={documentType} onChange={(e) => setDocumentType(e.target.value)}>
              <option value="aadhaar">Aadhaar Card</option>
              <option value="pan">PAN Card</option>
              <option value="passport">Passport</option>
            </select>
          </div>

          <div className="form-group">
            <label>Upload Document</label>
            <input type="file" accept="image/*" onChange={handleFileChange} required />
          </div>

          {preview && (
            <div className="preview">
              <img src={preview} alt="Preview" />
            </div>
          )}

          <button type="submit" disabled={loading || !file}>
            {loading ? 'Verifying...' : 'Verify Document'}
          </button>
        </form>

        {result && (
          <div className={`result-card ${result.fraudDetected ? 'fraud' : 'verified'}`}>
            <h3>{result.fraudDetected ? '⚠️ Fraud Detected' : '✅ Document Verified'}</h3>
            <div className="result-details">
              <p><strong>Status:</strong> {result.status}</p>
              <p><strong>Document Type:</strong> {result.documentType}</p>
              <p><strong>Fraud Score:</strong> {(result.fraudScore * 100).toFixed(2)}%</p>
              {result.verificationDetails && (
                <>
                  <p><strong>Detected Type:</strong> {result.verificationDetails.detectedType}</p>
                  <p><strong>Confidence:</strong> {(result.verificationDetails.confidence * 100).toFixed(2)}%</p>
                  <p><strong>Similarity:</strong> {(result.verificationDetails.similarity * 100).toFixed(2)}%</p>
                </>
              )}
            </div>
            <button onClick={() => navigate('/history')}>View History</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Verify
