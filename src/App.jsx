import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AddCallTask from './pages/AddCallTask'
import CallRecords from './pages/CallRecords'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true'
  })
  const [callSessions, setCallSessions] = useState(() => {
    const saved = localStorage.getItem('callSessions')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('isAuthenticated', isAuthenticated)
  }, [isAuthenticated])

  useEffect(() => {
    localStorage.setItem('callSessions', JSON.stringify(callSessions))
  }, [callSessions])

  const addCallSession = (session) => {
    setCallSessions([...callSessions, { ...session, id: Date.now() }])
  }

  const deleteCallSession = (id) => {
    setCallSessions(callSessions.filter(session => session.id !== id))
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login onLogin={() => setIsAuthenticated(true)} />} />
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard sessions={callSessions} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/add-task" element={isAuthenticated ? <AddCallTask onAdd={addCallSession} /> : <Navigate to="/login" />} />
        <Route path="/records" element={isAuthenticated ? <CallRecords sessions={callSessions} onDelete={deleteCallSession} /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
