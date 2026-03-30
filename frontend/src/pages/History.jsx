import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

function History() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.get('http://localhost:5000/api/kyc/history', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      setHistory(res.data)
    } catch (err) {
      console.error('Failed to fetch history', err)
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

      <div className="history-container">
        <h2>Verification History</h2>
        
        {loading ? (
          <p>Loading...</p>
        ) : history.length === 0 ? (
          <div className="empty-state">
            <p>No verification history yet</p>
            <Link to="/verify" className="cta-button">Start Verification</Link>
          </div>
        ) : (
          <div className="history-list">
            {history.map((record) => (
              <div key={record._id} className={`history-card ${record.fraudDetected ? 'fraud' : 'verified'}`}>
                <div className="history-header">
                  <h3>{record.documentType.toUpperCase()}</h3>
                  <span className={`status-badge ${record.status}`}>{record.status}</span>
                </div>
                <div className="history-details">
                  <p><strong>Date:</strong> {new Date(record.createdAt).toLocaleString()}</p>
                  <p><strong>Fraud Score:</strong> {(record.fraudScore * 100).toFixed(2)}%</p>
                  {record.verificationDetails && (
                    <>
                      <p><strong>Confidence:</strong> {(record.verificationDetails.confidence * 100).toFixed(2)}%</p>
                      <p><strong>Similarity:</strong> {(record.verificationDetails.similarity * 100).toFixed(2)}%</p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default History
