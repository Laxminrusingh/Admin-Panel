import { useState } from 'react'
import { Link } from 'react-router-dom'
import RepliesModal from '../components/RepliesModal'

export default function CallRecords({ sessions, onDelete }) {
  const [selectedSession, setSelectedSession] = useState(null)
  const [menuOpen, setMenuOpen] = useState(null)

  return (
    <div className="container">
      <nav className="navbar">
        <h2>📋 Call Records</h2>
        <Link to="/dashboard" className="btn">← Back</Link>
      </nav>

      <div className="card">
        {sessions.length === 0 ? (
          <p>No call records yet. <Link to="/add-task">Start a session</Link></p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Topic</th>
                <th>Date/Time</th>
                <th>Calls</th>
                <th>Satisfaction</th>
                <th>Action</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {sessions.map(s => (
                <tr key={s.id}>
                  <td data-label="Topic">{s.topic}</td>
                  <td data-label="Date/Time"><span style={{ background: '#E0F2FE', color: '#0369A1', padding: '4px 12px', borderRadius: '8px', fontWeight: '600' }}>{new Date(s.date).toLocaleString()}</span></td>
                 <td data-label="Calls"><span style={{ background: '#FED7AA', color: '#C2410C', padding: '4px 12px', borderRadius: '8px', fontWeight: '600' }}>📞 {s.numbers.length}</span></td>
                  <td data-label="Satisfaction">
                    <span className="satisfaction-badge">{s.satisfaction}%</span>
                  </td>
                  <td data-label="Action">
                    <button 
                      className="btn-small"
                      style={{ background: '#6366F1', color: '#FFFFFF', border: 'none' }}
                      onClick={() => setSelectedSession(s)}
                    >
                      📝 Summary
                    </button>
                  </td>
                  <td data-label="" style={{ position: 'relative' }}>
                    <button 
                      className="menu-btn"
                      onClick={() => setMenuOpen(menuOpen === s.id ? null : s.id)}
                    >
                      ⋮
                    </button>
                    {menuOpen === s.id && (
                      <div className="dropdown-menu">
                        <button 
                          onClick={() => {
                            if (confirm('Are you sure you want to delete this record?')) {
                              onDelete(s.id)
                              setMenuOpen(null)
                            }
                          }}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedSession && (
        <RepliesModal 
          session={selectedSession} 
          onClose={() => setSelectedSession(null)} 
        />
      )}
    </div>
  )
}
