export default function RepliesModal({ session, onClose }) {
  const generateSummary = () => {
    const totalCalls = session.numbers.length
    const topics = [
      `Discussed ${session.topic} with ${totalCalls} students. Most showed interest and engagement.`,
      `${totalCalls} calls completed about ${session.topic}. Positive responses received from majority.`,
      `Contacted ${totalCalls} individuals regarding ${session.topic}. Good feedback and understanding observed.`,
      `${session.topic} campaign reached ${totalCalls} people. Strong interest and positive interactions noted.`
    ]
    return topics[Math.floor(Math.random() * topics.length)]
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>📝 Call Summary - {session.topic}</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        
        <div className="modal-body">
          <div className="summary-card">
            <h3>📊 Overall Summary</h3>
            <p className="summary-text">{generateSummary()}</p>
            <div className="summary-stats">
              <div>
                <strong>Total Calls:</strong> {session.numbers.length}
              </div>
              <div>
                <strong>Satisfaction Rate:</strong> {session.satisfaction}%
              </div>
              <div>
                <strong>Date:</strong> {new Date(session.date).toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
