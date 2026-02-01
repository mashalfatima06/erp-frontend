import React, { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import CreateOrderModal from './components/CreateOrderModal'
import TLView from './components/TLView'
import TeamView from './components/TeamView'
import Login from './components/Login'
import { getSession, logout } from './utils/auth'

const sampleProducts = [
  {
    id: 'p1',
    name: 'Website Redesign',
    phases: [
      { id: 'p1-1', name: 'UX/Design', duration: 5, tl: '' },
      { id: 'p1-2', name: 'Frontend Dev', duration: 8, tl: '' },
      { id: 'p1-3', name: 'Backend API', duration: 6, tl: '' },
      { id: 'p1-4', name: 'QA & Testing', duration: 4, tl: '' }
    ]
  },
  {
    id: 'p2',
    name: 'Mobile App MVP',
    phases: [
      { id: 'p2-1', name: 'Spec & Design', duration: 3, tl: '' },
      { id: 'p2-2', name: 'iOS Development', duration: 10, tl: '' },
      { id: 'p2-3', name: 'QA', duration: 5, tl: '' }
    ]
  },
  {
    id: 'p3',
    name: 'Data Migration',
    phases: [
      { id: 'p3-1', name: 'Analysis', duration: 2, tl: '' },
      { id: 'p3-2', name: 'ETL Development', duration: 7, tl: '' },
      { id: 'p3-3', name: 'Validation', duration: 3, tl: '' }
    ]
  }
]

const sampleOrders = [
  {
    id: 'o1',
    productId: 'p1',
    productName: 'Website Redesign',
    phases: [
      { id: 'p1-1', name: 'UX/Design', duration: 5, tl: 'tl1', completed: true, tlStatus: 'accepted', orderId: 'o1', orderName: 'Website Redesign', phaseIndex: 0 },
      { id: 'p1-2', name: 'Frontend Dev', duration: 8, tl: 'tl1', completed: false, tlStatus: 'accepted', orderId: 'o1', orderName: 'Website Redesign', phaseIndex: 1 },
      { id: 'p1-3', name: 'Backend API', duration: 6, tl: 'tl2', completed: false, tlStatus: 'accepted', orderId: 'o1', orderName: 'Website Redesign', phaseIndex: 2 },
      { id: 'p1-4', name: 'QA & Testing', duration: 4, tl: '', completed: false, tlStatus: 'unassigned', orderId: 'o1', orderName: 'Website Redesign', phaseIndex: 3 }
    ],
    status: 'active'
  },
  {
    id: 'o2',
    productId: 'p2',
    productName: 'Mobile App MVP',
    phases: [
      { id: 'p2-1', name: 'Spec & Design', duration: 3, tl: 'tl2', completed: true, tlStatus: 'accepted', orderId: 'o2', orderName: 'Mobile App MVP', phaseIndex: 0 },
      { id: 'p2-2', name: 'iOS Development', duration: 10, tl: 'tl2', completed: false, tlStatus: 'accepted', orderId: 'o2', orderName: 'Mobile App MVP', phaseIndex: 1 },
      { id: 'p2-3', name: 'QA', duration: 5, tl: '', completed: false, tlStatus: 'unassigned', orderId: 'o2', orderName: 'Mobile App MVP', phaseIndex: 2 }
    ],
    status: 'active'
  }
]

export default function App() {
  const [products] = useState(sampleProducts)
  const [orders, setOrders] = useState(sampleOrders)
  const [requests, setRequests] = useState([])
  const [showCreate, setShowCreate] = useState(false)
  const [session, setSession] = useState(null)

  useEffect(() => {
    const s = getSession()
    if (s) setSession(s)
  }, [])

  // publish: create pending requests for any phase that has a TL assigned
  function publishOrder(productWithPhases) {
    const id = `o${Date.now()}`
    const phases = productWithPhases.phases.map((p, idx) => ({
      ...p,
      completed: false,
      tlStatus: p.tl ? 'pending' : 'unassigned',
      orderId: id,
      orderName: productWithPhases.name,
      phaseIndex: idx
    }))

    const order = {
      id,
      productId: productWithPhases.id,
      productName: productWithPhases.name,
      phases,
      status: 'pending'
    }

    setOrders((s) => [order, ...s])

    // add requests for phases assigned to TLs
    const newRequests = phases
      .filter((ph) => ph.tl && ph.tlStatus === 'pending')
      .map((ph) => ({
        id: `r${Date.now()}-${Math.random().toString(36).slice(2,6)}`,
        tlId: ph.tl,
        orderId: id,
        productName: productWithPhases.name,
        phaseId: ph.id,
        phaseName: ph.name,
        phaseIndex: ph.phaseIndex
      }))

    setRequests((r) => [...newRequests, ...r])
    setShowCreate(false)
  }

  function cancelOrder(id) {
    setOrders((s) => s.map(o => o.id === id ? { ...o, status: 'cancelled' } : o))
  }

  function acceptRequest(reqId, tlId) {
    const req = requests.find(r => r.id === reqId)
    if (!req) return

    setRequests((r) => r.filter(x => x.id !== reqId))

    setOrders((list) => list.map(o => {
      if (o.id !== req.orderId) return o
      const phases = o.phases.map(ph => ph.id === req.phaseId ? { ...ph, tlStatus: 'accepted', tl: tlId } : ph)
      const status = 'active'
      return { ...o, phases, status }
    }))
  }

  function denyRequest(reqId) {
    const req = requests.find(r => r.id === reqId)
    if (!req) return
    setRequests((r) => r.filter(x => x.id !== reqId))
    setOrders((list) => list.map(o => {
      if (o.id !== req.orderId) return o
      const phases = o.phases.map(ph => ph.id === req.phaseId ? { ...ph, tlStatus: 'rejected' } : ph)
      return { ...o, phases }
    }))
  }

  function markPhaseCompleted(orderId, phaseId) {
    setOrders((list) => list.map(o => {
      if (o.id !== orderId) return o
      const phases = o.phases.map(ph => ph.id === phaseId ? { ...ph, completed: true } : ph)
      const allDone = phases.every(p => p.completed)
      return { ...o, phases, status: allDone ? 'completed' : o.status }
    }))
  }

  function handleLogout() {
    logout()
    setSession(null)
  }

  const role = session?.role || null

  return (
    <div className="app">
      {!session && <Login onLogin={(s) => setSession(s)} />}

      {session && (
        <>
          <header>
            <h1>ERP System</h1>
            <div className="header-right">
              <div className="user-info">
                <span className="user-name">{session.name}</span>
                <span className="user-role">{session.role.toUpperCase()}</span>
              </div>
              {role === 'manager' && <button onClick={() => setShowCreate(true)} className="create-btn">+ Create Order</button>}
              <button onClick={handleLogout} className="logout-btn">Sign out</button>
            </div>
          </header>

          <main>
            {role === 'manager' && (
              <Dashboard orders={orders} onCancel={cancelOrder} />
            )}

            {role === 'tl' && (
              <TLView
                tlId={session.id}
                requests={requests}
                onAccept={acceptRequest}
                onDeny={denyRequest}
                orders={orders}
                onMarkCompleted={markPhaseCompleted}
              />
            )}

            {role === 'team' && (
              <TeamView tlId={session.tlId} orders={orders} />
            )}
          </main>
        </>
      )}

      {showCreate && (
        <CreateOrderModal
          products={products}
          onClose={() => setShowCreate(false)}
          onPublish={publishOrder}
        />
      )}
    </div>
  )
}
