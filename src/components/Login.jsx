import React, { useState } from 'react'
import { login } from '../utils/auth'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  function submit(e) {
    e.preventDefault()
    const s = login(username.trim(), password)
    if (!s) return setErr('Invalid credentials')
    onLogin(s)
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>ERP Sign In</h2>
        <form onSubmit={submit}>
          <label>Username<input value={username} onChange={e=>setUsername(e.target.value)} autoFocus/></label>
          <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></label>
          {err && <div className="error">{err}</div>}
          <div style={{display:'flex',gap:8,justifyContent:'space-between',alignItems:'center'}}>
            <button type="submit">Sign in</button>
            <div style={{fontSize:12,color:'#666'}}>
              Demo: `manager/12345`, `lead/12345`, `team/12345`
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
