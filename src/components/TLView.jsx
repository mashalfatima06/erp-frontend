import React from 'react'

export default function TLView({ tlId, requests, onAccept, onDeny, orders, onMarkCompleted }) {
  const myRequests = requests.filter(r => r.tlId === tlId)

  // active phases assigned to me
  const activePhases = []
  orders.forEach(o => {
    o.phases.forEach(ph => {
      if (ph.tl === tlId && ph.tlStatus === 'accepted' && !ph.completed) {
        activePhases.push({ orderId: o.id, orderName: o.productName, ...ph })
      }
    })
  })

  return (
    <div>
      <section className="dashboard" style={{ marginBottom: '24px' }}>
        <h2>Assignment Requests ({myRequests.length})</h2>
        {myRequests.length === 0 && <div style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>No pending requests.</div>}
        <ul className="order-list">
          {myRequests.map(r => (
            <li key={r.id}>
              <div style={{ flex: 1 }}>
                <strong>{r.productName}</strong>
                <div className="meta">Phase: {r.phaseName}</div>
              </div>
              <div className="actions">
                <button onClick={() => onAccept(r.id, tlId)} style={{ background: '#16a34a' }}>Accept</button>
                <button onClick={() => onDeny(r.id)} style={{ background: '#ea8c55' }}>Deny</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="dashboard">
        <h2>Currently Active Phase ({activePhases.length})</h2>
        {activePhases.length === 0 && <div style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>No active phase.</div>}
        <ul className="order-list">
          {activePhases.map(ph => (
            <li key={ph.id}>
              <div style={{ flex: 1 }}>
                <strong>{ph.orderName}</strong>
                <div className="meta">Phase: {ph.name} • Duration: {ph.duration} days</div>
              </div>
              <div className="actions">
                <button onClick={() => onMarkCompleted(ph.orderId, ph.id)} style={{ background: '#16a34a' }}>✓ Mark Completed</button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
