import React from 'react'
import './Tools.css'

const Services = () => {
  return (
    <div className="tools-page">
      <header className="section-header">
        <h1 className="section-title">Services</h1>
        <p className="section-description">Professional digital marketing services to accelerate your growth.</p>
      </header>

      <div className="tools-grid">
        <div className="feature-card">
          <div className="feature-icon">🚀</div>
          <h3 className="feature-title">SEO Optimization</h3>
          <p className="feature-description">On-page and technical SEO to improve rankings and visibility.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">✍️</div>
          <h3 className="feature-title">Content Marketing</h3>
          <p className="feature-description">High-quality content that engages users and drives conversions.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📣</div>
          <h3 className="feature-title">Social Media</h3>
          <p className="feature-description">Build your brand and community across social platforms.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💰</div>
          <h3 className="feature-title">PPC Advertising</h3>
          <p className="feature-description">Data-driven campaigns for immediate, measurable results.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3 className="feature-title">Analytics & Reporting</h3>
          <p className="feature-description">Transparent reporting to track ROI and inform strategy.</p>
        </div>
      </div>
    </div>
  )
}

export default Services
