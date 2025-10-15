import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Tools from './pages/Tools'
import BacklinkCheckerPage from './pages/BacklinkCheckerPage'
import BlogTitleGeneratorPage from './pages/BlogTitleGeneratorPage'
import KeywordSuggestionToolPage from './pages/KeywordSuggestionToolPage'
import MetaTagGeneratorPage from './pages/MetaTagGeneratorPage'
import SchemaMarkupGeneratorPage from './pages/SchemaMarkupGeneratorPage'
import Dashboard from './pages/Dashboard'
import Services from './pages/Services'
import Login from './pages/Login'
import Register from './pages/Register'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/tools/meta-tags" element={<MetaTagGeneratorPage />} />
            <Route path="/tools/blog-titles" element={<BlogTitleGeneratorPage />} />
            <Route path="/tools/schema" element={<SchemaMarkupGeneratorPage />} />
            <Route path="/tools/keywords" element={<KeywordSuggestionToolPage />} />
            <Route path="/tools/backlinks" element={<BacklinkCheckerPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
