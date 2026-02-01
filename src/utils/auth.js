const users = [
  { username: 'manager', password: '12345', role: 'manager', id: 'manager', name: 'Manager' },
  { username: 'lead', password: '12345', role: 'tl', id: 'tl1', name: 'Team Lead' },
  { username: 'team', password: '12345', role: 'team', id: 'teamA', name: 'Team Member', tlId: 'tl1' }
]

export function login(username, password) {
  const u = users.find(x => x.username === username && x.password === password)
  if (!u) return null
  const session = { id: u.id, role: u.role, name: u.name, tlId: u.tlId || null }
  localStorage.setItem('erp_session', JSON.stringify(session))
  return session
}

export function logout() {
  localStorage.removeItem('erp_session')
}

export function getSession() {
  try {
    return JSON.parse(localStorage.getItem('erp_session'))
  } catch (e) {
    return null
  }
}
