import { Link, useNavigate } from 'react-router-dom'

function Dashboard({ setToken }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    setToken(null)
    navigate('/login')
  }

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>AI KYC Fraud Detection</h1>
        <div className="nav-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/verify">Verify Document</Link>
          <Link to="/history">History</Link>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>
      
      <div className="dashboard-content">
        <div className="hero">
          <h2>Welcome to AI-Powered KYC Verification</h2>
          <p>Secure, fast, and accurate document verification using advanced AI models</p>
        </div>

        <div className="features">
          <div className="feature-card">
            <div className="icon">🔍</div>
            <h3>Document Classification</h3>
            <p>Automatically detects Aadhaar, PAN, and Passport documents</p>
          </div>
          
          <div className="feature-card">
            <div className="icon">🛡️</div>
            <h3>Fraud Detection</h3>
            <p>Advanced GNN models detect fraudulent documents with high accuracy</p>
          </div>
          
          <div className="feature-card">
            <div className="icon">📊</div>
            <h3>Verification History</h3>
            <p>Track all verification attempts with detailed analysis</p>
          </div>
        </div>

        <div className="cta">
          <Link to="/verify" className="cta-button">Start Verification</Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
