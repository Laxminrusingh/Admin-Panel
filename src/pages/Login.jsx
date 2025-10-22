import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RobotMascot from '../components/RobotMascot'

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    
    // Mock credentials - replace with real authentication later
    if (email === 'laxminrusingh8@gmail.com' && password === 'Laxmi@123') {
      onLogin()
      navigate('/dashboard')
    } else {
      setError('Invalid email or password')
    }
  }

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="robot-section">
          <div style={{ animation: 'float 3s ease-in-out infinite' }}>
            <RobotMascot />
          </div>
        </div>
        <div className="card login-card">
          <h1 style={{ textAlign: 'center', color: '#1a1a1a', fontWeight: 'bold', marginBottom: '30px', fontSize: '28px' }}>🤖 AI CRM Admin</h1>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit}>
            <label style={{ color: '#1a1a1a', fontWeight: '600', marginBottom: '8px', display: 'block' }}>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ marginBottom: '20px' }}
              required
            />
            <label style={{ color: '#1a1a1a', fontWeight: '600', marginBottom: '8px', display: 'block' }}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ marginBottom: '25px' }}
              required
            />
            <button type="submit" className="btn-primary" style={{ background: '#1a87f7', color: '#FFFFFF', border: 'none', padding: '14px', fontSize: '16px', fontWeight: 'bold', borderRadius: '8px', width: '100%', cursor: 'pointer', transition: 'all 0.3s ease' }}>Login</button>
          </form>
        </div>
      </div>
      <style>{`
        .login-container {
          min-height: 100vh;
          background: #1E4AE9;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        .login-wrapper {
          display: flex;
          max-width: 900px;
          width: 100%;
          gap: 40px;
          align-items: center;
        }
        .robot-section {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .login-card {
          flex: 1;
          max-width: 400px;
          background-color: #ffffff;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          border-radius: 12px;
          padding: 40px;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @media (max-width: 768px) {
          .login-wrapper {
            flex-direction: column;
            gap: 20px;
          }
          .robot-section {
            order: 1;
          }
          .login-card {
            order: 2;
            max-width: 100%;
            padding: 25px;
          }
        }
        @media (max-width: 480px) {
          .login-container {
            padding: 10px;
          }
          .login-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  )
}
