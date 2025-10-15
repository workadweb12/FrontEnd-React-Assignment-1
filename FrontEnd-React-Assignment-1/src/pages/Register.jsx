import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './ToolPage.css'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    // Implement registration integration here
    alert(`Account created for ${name}`)
  }

  return (
    <div className="tool-page">
      <header className="section-header">
        <h1 className="section-title">Register</h1>
        <p className="section-description">Create your account to start using our tools.</p>
      </header>
      <form className="form-card" onSubmit={handleSubmit}>
        <label className="form-label">Full Name</label>
        <input className="form-input" type="text" value={name} onChange={(e) => setName(e.target.value)} required />

        <label className="form-label">Email</label>
        <input className="form-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label className="form-label">Password</label>
        <input className="form-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <button className="btn-primary" type="submit">Create Account</button>
      </form>
      <p style={{ marginTop: '1rem', textAlign: 'center' }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </div>
  )
}

export default Register
