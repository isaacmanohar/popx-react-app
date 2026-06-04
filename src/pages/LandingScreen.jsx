import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import './LandingScreen.css';

const LandingScreen = () => {
  const navigate = useNavigate();
  const [particles, setParticles] = useState([]);

  // Generate coin rain particles on component mount
  useEffect(() => {
    const generated = Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 90 + 5}%`, // Stagger horizontally
      size: `${Math.random() * 10 + 18}px`, // Random sizes between 18px and 28px
      duration: `${Math.random() * 3 + 4}s`, // Random fall duration (4s to 7s)
      delay: `${Math.random() * -7}s`, // Negative delay to prevent all starting at once on load
      symbol: Math.random() > 0.5 ? '$' : '₹' // Random currency symbol
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="landing-container">
      {/* Coin Rain overlay container */}
      <div className="landing-coins-container">
        {particles.map((p) => (
          <div 
            key={p.id} 
            className="falling-coin-rain"
            style={{ 
              left: p.left,
              width: p.size,
              height: p.size,
              fontSize: `${parseFloat(p.size) * 0.45}px`,
              animationDuration: p.duration,
              animationDelay: p.delay
            }}
          >
            {p.symbol}
          </div>
        ))}
      </div>

      <div className="landing-header">
        <h1 className="landing-title">Welcome to PopX</h1>
        <p className="landing-subtitle">
          Lorem ipsum dolor sit amet, <br />
          consectetur adipiscing elit,
        </p>
      </div>

      <div className="landing-actions">
        <Button 
          variant="primary" 
          onClick={() => navigate('/signup')}
          className="landing-btn"
        >
          Create Account
        </Button>
        
        <Button 
          variant="secondary" 
          onClick={() => navigate('/login')}
          className="landing-btn"
        >
          Already Registered? Login
        </Button>
      </div>
    </div>
  );
};

export default LandingScreen;
