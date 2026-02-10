import React, { useState } from 'react'

function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <div className="app-container">
            {/* 
        CHALLENGE: 
        1. Fix the Navbar layout.
        2. Make it responsive (mobile menu).
      */}
            <nav className="navbar" data-testid="navbar">
                <div className="logo">DevArena</div>

                {/* Mobile Menu Button (Hidden on Desktop) */}
                <button
                    className="menu-toggle"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle navigation"
                >
                    ☰
                </button>

                {/* Navigation Links */}
                <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`} data-testid="nav-links">
                    <li><a href="#features">Features</a></li>
                    <li><a href="#pricing">Pricing</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>

            {/* 
        CHALLENGE:
        3. Center the Hero content.
      */}
            <header className="hero" data-testid="hero">
                <div className="hero-content">
                    <h1>Build Better Software</h1>
                    <p>Master modern web development with interactive challenges.</p>
                    <div className="hero-buttons">
                        <button className="btn primary">Get Started</button>
                        <button className="btn secondary">Learn More</button>
                    </div>
                </div>
            </header>

            <section className="features-preview">
                <h2>Why DevArena?</h2>
                <div className="feature-grid">
                    <div className="feature-card">Real Projects</div>
                    <div className="feature-card">Instant Feedback</div>
                    <div className="feature-card">Career Growth</div>
                </div>
            </section>
        </div>
    )
}

export default App
