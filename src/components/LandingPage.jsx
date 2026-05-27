import { useState } from 'react'
import '../styles/LandingPage.css'

function LandingPage() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setEmail('')
      setTimeout(() => setIsSubmitted(false), 3000)
    }
  }

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">🥤 MustDrink</div>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Your Daily Hydration Companion</h1>
          <p className="hero-subtitle">
            Stay hydrated, stay healthy. Track your water intake and achieve your wellness goals.
          </p>
          <button className="cta-button">Get Started</button>
        </div>
        <div className="hero-image">
          <div className="water-glass">💧</div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2>Why MustDrink?</h2>
        <p className="section-subtitle">
          Proper hydration is the foundation of good health
        </p>
        <div className="about-cards">
          <div className="card">
            <span className="icon">⚡</span>
            <h3>Energy Boost</h3>
            <p>Stay energized throughout the day with proper hydration.</p>
          </div>
          <div className="card">
            <span className="icon">💪</span>
            <h3>Better Health</h3>
            <p>Improve your physical and mental well-being.</p>
          </div>
          <div className="card">
            <span className="icon">📊</span>
            <h3>Track Progress</h3>
            <p>Monitor your daily water intake easily.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <h2>Amazing Features</h2>
        <div className="features-grid">
          <div className="feature-item">
            <h3>📱 Mobile Friendly</h3>
            <p>Access from anywhere, anytime on any device.</p>
          </div>
          <div className="feature-item">
            <h3>⏰ Smart Reminders</h3>
            <p>Get notified when it's time to drink water.</p>
          </div>
          <div className="feature-item">
            <h3>📈 Progress Tracking</h3>
            <p>Visualize your hydration journey with charts.</p>
          </div>
          <div className="feature-item">
            <h3>🎯 Goal Setting</h3>
            <p>Set personalized daily water intake goals.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Join Our Community</h2>
        <p className="section-subtitle">Get updates about new features and tips</p>
        
        {isSubmitted && (
          <div className="success-message">
            ✅ Thank you! Check your email for updates.
          </div>
        )}
        
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="submit-button">Subscribe</button>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 MustDrink. All rights reserved.</p>
          <div className="social-links">
            <a href="#twitter">Twitter</a>
            <a href="#instagram">Instagram</a>
            <a href="#linkedin">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
