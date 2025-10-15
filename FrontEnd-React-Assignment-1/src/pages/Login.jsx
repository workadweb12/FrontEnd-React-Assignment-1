import React, { useState } from 'react'
import './ToolPage.css'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Implement auth integration here
    alert(`Logged in as ${email}`)
  }

  return (
    <div className="tool-page">
      <header className="section-header">
        <h1 className="section-title">Login</h1>
        <p className="section-description">Access your DigitalPro dashboard.</p>
      </header>
      <form className="form-card" onSubmit={handleSubmit}>
        <label className="form-label">Email</label>
        <input className="form-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label className="form-label">Password</label>
        <input className="form-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button className="btn-primary" type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login
