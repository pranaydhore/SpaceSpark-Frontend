// Hero.js
import React from 'react';
import './Hero.css';

function Hero () {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">About ScoreSpark</h1>
          <p className="hero-description">
            Igniting your trading potential with smart analytics, lightning-fast execution, 
            and transparent pricing that puts you ahead of the market.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;