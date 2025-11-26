import { useState } from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="ai-chat-mockup"></div>
      </div>
      <div className="hero-content">
        <h1 className="hero-title">
          Your Website is Invisible to <span className="highlight">47% of Online Search</span>
        </h1>
        <p className="hero-subtitle">
          ChatGPT, Perplexity, and Claude are recommending your competitors—not you. Here's how to fix it.
        </p>
        <div className="hero-cta">
          <button className="btn btn-primary">See Your AI Visibility Score - Free</button>
          <button className="btn btn-secondary">Watch 2-Min Demo</button>
        </div>
      </div>
      <div className="live-counter">
        <span className="counter-label">AI citations tracked this month:</span>
        <span className="counter-number">{(284759).toLocaleString()}</span>
      </div>
    </section>
  );
};

export default Hero;
