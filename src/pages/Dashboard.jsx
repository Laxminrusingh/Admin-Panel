import { Link, useNavigate } from 'react-router-dom'

export default function Dashboard({ sessions, onLogout }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }
  const totalCalls = sessions.reduce((sum, s) => sum + s.numbers.length, 0)
  const avgSatisfaction = sessions.length > 0
    ? (sessions.reduce((sum, s) => sum + s.satisfaction, 0) / sessions.length).toFixed(1)
    : 0

  return (
    <div className="container">
      <nav className="navbar">
        <h2>📊 Dashboard</h2>
        <div>
          <Link to="/add-task" className="btn">➕ Add Task</Link>
          <Link to="/records" className="btn">📋 Records</Link>
          <button onClick={handleLogout} className="btn-logout"> ➜] Logout</button>
        </div>
      </nav>

      <div className="stats-grid">
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #FBBF24, #F59E0B)' }}>
          <h3>{sessions.length}</h3>
          <p>Total Sessions</p>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #EF4444, #DC2626)' }}>
          <h3>{totalCalls}</h3>
          <p>Calls Made</p>
        </div>
        <div className="stat-card" style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>
          <h3>{avgSatisfaction}%</h3>
          <p>Avg Satisfaction</p>
        </div>
      </div>

      <div className="card">
        <h3>📞 Recent Sessions</h3>
        {sessions.length === 0 ? (
          <p>No call sessions yet. <Link to="/add-task">Create one</Link></p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Topic</th>
                <th>Date</th>
                <th>Calls</th>
                <th>Satisfaction</th>
              </tr>
            </thead>
            <tbody>
              {sessions.slice(-5).reverse().map(s => (
                <tr key={s.id}>
                  <td data-label="Topic">{s.topic}</td>
                  <td data-label="Date"><span style={{ background: '#E0F2FE', color: '#0369A1', padding: '4px 12px', borderRadius: '8px', fontWeight: '600' }}>📅 {new Date(s.date).toLocaleDateString()}</span></td>
                  <td data-label="Calls"><span style={{ background: '#FED7AA', color: '#C2410C', padding: '4px 12px', borderRadius: '8px', fontWeight: '600' }}>📞 {s.numbers.length}</span></td>
                  <td data-label="Satisfaction"><span className="satisfaction-badge">{s.satisfaction}%</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
