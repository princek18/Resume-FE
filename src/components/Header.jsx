import React from 'react'
import { getUserFromSession, clearSession } from '../utils/session'
import { useNavigate } from 'react-router-dom'

export default function Header() {
  const user = getUserFromSession()
  const navigate = useNavigate()

  function logout() {
    clearSession()
    navigate('/login')
  }

  return (
    <header className="header">
      <div className="brand">ResumeApp</div>
      <div className="header-right">
        {user && <span className="username">{user.name}</span>}
        <button onClick={logout} className="link-like">Logout</button>
      </div>
    </header>
  )
}
