import React, { useState } from 'react'

export default function Dashboard({ orders, onCancel }) {
  const [expanded, setExpanded] = useState(null)

  return (
    <section className="dashboard">
      <h2>Orders</h2>
      {orders.length === 0 && <div style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>No orders yet.</div>}
      <ul className="order-list">
        {orders.map((o) => (
          <li key={o.id} className={o.status === 'cancelled' ? 'cancelled' : ''}>
            <div style={{ flex: 1 }}>
              <strong>{o.productName}</strong>
              <div className="meta">{o.id} • {o.status.toUpperCase()}</div>
            </div>
            <div className="actions">
              <button onClick={() => setExpanded(expanded === o.id ? null : o.id)} style={{ background: '#f1f5f9', color: '#64748b' }}>
                {expanded === o.id ? '▲ Hide' : '▼ View'}
              </button>
              {o.status !== 'cancelled' && (
                <button onClick={() => onCancel(o.id)} style={{ background: '#dc2626' }}>Cancel</button>
              )}
            </div>
            {expanded === o.id && (
              <div style={{ gridColumn: '1/-1', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #e2e8f0' }}>
                <p style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: '600', color: '#64748b' }}>Phases</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {o.phases.map((p) => (
                    <li key={p.id} style={{ padding: '8px', background: '#f8fafc', marginBottom: '4px', borderRadius: '4px', fontSize: '12px' }}>
                      <span style={{ fontWeight: '600' }}>{p.name}</span> • {p.duration}d • TL: <span style={{ color: p.tl ? '#16a34a' : '#dc2626' }}>{p.tl ? 'Assigned' : 'Unassigned'}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
