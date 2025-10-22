import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function AddCallTask({ onAdd }) {
  const [topic, setTopic] = useState('')
  const [numbers, setNumbers] = useState('')
  const [loading, setLoading] = useState(false)
  const [phoneCount, setPhoneCount] = useState(0)
  const navigate = useNavigate()

  const handleFileUpload = async (e) => {
    const file = e.target.files[0]
    if (file) {
      setLoading(true)
      setPhoneCount(0)
      try {
        if (file.type === 'application/pdf') {
          const arrayBuffer = await file.arrayBuffer()
          const uint8Array = new Uint8Array(arrayBuffer)
          let text = ''
          
          for (let i = 0; i < uint8Array.length; i++) {
            const char = String.fromCharCode(uint8Array[i])
            if (char.match(/[0-9\s+\-().]/)) {
              text += char
            }
          }
          
          const phoneNumbers = extractPhoneNumbers(text)
          
          if (phoneNumbers.length > 0) {
            setNumbers(phoneNumbers.join('\n'))
            setPhoneCount(phoneNumbers.length)
          } else {
            alert('No phone numbers found in PDF')
          }
        } else {
          const text = await file.text()
          const phoneNumbers = extractPhoneNumbers(text)
          setNumbers(phoneNumbers.join('\n'))
          setPhoneCount(phoneNumbers.length)
        }
      } catch (error) {
        console.error('File upload error:', error)
        alert('Error reading file: ' + error.message)
      } finally {
        setLoading(false)
      }
    }
  }

  const extractPhoneNumbers = (text) => {
    const phonePatterns = [
      /\+?\d{1,3}[\s.-]?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}/g,
      /\b\d{10}\b/g,
      /\+\d{11,15}/g
    ]
    
    let allMatches = []
    phonePatterns.forEach(pattern => {
      const matches = text.match(pattern) || []
      allMatches = [...allMatches, ...matches]
    })
    
    const cleaned = allMatches.map(num => num.replace(/[^0-9+]/g, ''))
    return [...new Set(cleaned)].filter(num => num.length >= 10)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!topic.trim()) {
      alert('Please enter a topic name')
      return
    }
    
    const numberList = numbers.split('\n').filter(n => n.trim())
    
    if (numberList.length === 0) {
      alert('Please add phone numbers before starting the call session')
      return
    }
    
    console.log('Starting call session with:', { topic, numberCount: numberList.length })
    
    const mockReplies = numberList.map((num, index) => ({
      number: num.trim(),
      name: `Student ${Math.floor(Math.random() * 1000)}`,
      conversation: `AI: Hello! I'd like to discuss ${topic} with you.\nStudent: Sure, I'm interested.\nAI: Great! ${topic} is very important because...\nStudent: That makes sense. Thank you!`,
      callStatus: 'completed',
      duration: `${Math.floor(Math.random() * 5) + 2} min`
    }))

    const callSession = {
      topic: topic.trim(),
      numbers: numberList.map(n => n.trim()),
      date: Date.now(),
      satisfaction: Math.floor(Math.random() * 30) + 70,
      replies: mockReplies,
      totalCalls: numberList.length,
      successfulCalls: Math.floor(numberList.length * 0.8) // 80% success rate
    }

    onAdd(callSession)

    alert(`Call session started successfully!\n\nTopic: ${topic}\nNumbers to call: ${numberList.length}`)
    navigate('/records')
  }

  return (
    <div className="container">
      <nav className="navbar">
        <h2>➕ Add Call Task</h2>
        <Link to="/dashboard" className="btn">← Back</Link>
      </nav>

      <div className="card">
        <form onSubmit={handleSubmit}>
          <label>🧩 Topic Name</label>
          <input
            type="text"
            placeholder="e.g., AI in Education"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            required
          />

          <label>📞 Phone Numbers</label>
          <div className="file-upload">
            <input
              type="file"
              accept=".txt,.csv,.pdf"
              onChange={handleFileUpload}
              id="file-upload"
            />
            <label htmlFor="file-upload" className="file-label">
              📎 Upload File (txt/csv/pdf)
            </label>
          </div>
          {loading && (
            <div style={{color: '#667eea', fontWeight: 'bold', padding: '10px', background: '#f0f4ff', borderRadius: '5px', margin: '10px 0'}}>
              ⏳ Extracting phone numbers...
            </div>
          )}
          {phoneCount > 0 && (
            <div style={{color: '#10B981', fontWeight: 'bold', padding: '10px', background: '#D1FAE5', borderRadius: '5px', margin: '10px 0', fontSize: '18px'}}>
              ✅ Found {phoneCount} phone numbers!
            </div>
          )}
          <div className="separator">OR</div>
          <textarea
            rows="8"
            placeholder="+1234567890&#10;+0987654321&#10;+1122334455"
            value={numbers}
            onChange={(e) => setNumbers(e.target.value)}
            required
          />

          <button type="submit" className="btn-primary" style={{ background: '#10B981', color: '#FFFFFF', border: 'none' }} disabled={loading}>▶ Start Calling</button>
        </form>
      </div>
    </div>
  )
}
