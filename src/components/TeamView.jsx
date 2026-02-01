import React from 'react'

export default function TeamView({ tlId, orders }) {
  // show active phases for the team of given TL (simpler: show phases accepted by that TL)
  const active = []
  orders.forEach(o => {
    o.phases.forEach(ph => {
      if (ph.tl === tlId && ph.tlStatus === 'accepted' && !ph.completed) {
        active.push({ orderId: o.id, orderName: o.productName, ...ph })
      }
    })
  })

  return (
    <section className="dashboard">
      <h2>Currently Active Phase ({active.length})</h2>
      {active.length === 0 && <div style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>No active work assigned to your team.</div>}
      <ul className="order-list">
        {active.map(a => (
          <li key={a.id}>
            <div style={{ flex: 1 }}>
              <strong>{a.orderName}</strong>
              <div className="meta">Phase: {a.name} • Duration: {a.duration} days • TL Lead</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
