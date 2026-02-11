import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import PitchPage from './pages/pitch';
import './App.css';

function App() {
    return (
        <Router>
            <div className="App">
                <nav className="navbar">
                    <div className="nav-container">
                        <h1 className="nav-logo">MarketAI Suite</h1>
                        <ul className="nav-menu">
                            <li className="nav-item">
                                <Link to="/" className="nav-link">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/pitch" className="nav-link">AI Sales Pitch</Link>
                            </li>
                        </ul>
                    </div>
                </nav>

                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/pitch" element={<PitchPage />} />
                </Routes>
            </div>
        </Router>
    );
}

// Simple Home Page Component
function HomePage() {
    return (
        <div className="home-container">
            <div className="home-content">
                <h1>Welcome to MarketAI Suite</h1>
                <p>AI-Powered Sales Tools for Modern Businesses</p>
                <div className="home-features">
                    <div className="feature-card">
                        <h3>🎯 AI Sales Pitch Generator</h3>
                        <p>Create personalized, compelling sales pitches powered by AI</p>
                        <Link to="/pitch" className="feature-btn">Get Started</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;
