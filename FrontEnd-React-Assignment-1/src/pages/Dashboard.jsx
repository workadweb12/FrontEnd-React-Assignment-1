import React from 'react'
import './ToolPage.css'

const Dashboard = () => {
  return (
    <div className="tool-page">
      <header className="section-header">
        <h1 className="section-title">Dashboard</h1>
        <p className="section-description">Overview of your SEO toolkit and recent activity.</p>
      </header>
      <section className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">📈</div>
          <h3 className="feature-title">Traffic Overview</h3>
          <p className="feature-description">Track visits, bounce rate, and conversions at a glance.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔎</div>
          <h3 className="feature-title">Keyword Watchlist</h3>
          <p className="feature-description">Monitor rankings for your important keywords.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔗</div>
          <h3 className="feature-title">Backlink Health</h3>
          <p className="feature-description">See new and lost backlinks and domain authority trends.</p>
        </div>
      </section>
    </div>
  )
}

export default Dashboard
