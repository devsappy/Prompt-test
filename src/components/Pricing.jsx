import './Pricing.css';

const Pricing = () => {
  return (
    <section className="pricing">
      <div className="container">
        <h2 className="section-title">Why This Matters NOW</h2>

        <div className="urgency-box">
          <div className="urgency-icon">❌</div>
          <h3>Waiting 6 months = watching competitors claim your AI territory</h3>
        </div>

        <div className="reasons">
          <div className="reason-item">
            <span className="bullet">•</span>
            <p>AI tools learn which sources are "trusted" based on early citation patterns</p>
          </div>
          <div className="reason-item">
            <span className="bullet">•</span>
            <p>First movers become the default recommendations</p>
          </div>
          <div className="reason-item">
            <span className="bullet">•</span>
            <p>Playing catch-up gets exponentially harder</p>
          </div>
        </div>

        <div className="early-adopter-alert">
          <p className="alert-text">The early adopter window closes in 2025.</p>
        </div>

        <div className="pricing-card">
          <h3 className="pricing-title">What You Get</h3>

          <div className="features-list">
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <div className="feature-content">
                <h4>AI Visibility Dashboard</h4>
                <p>Real-time tracking of every AI citation across ChatGPT, Perplexity, Claude, Gemini, and 12+ other platforms.</p>
              </div>
            </div>

            <div className="feature-item">
              <span className="feature-icon">🗺️</span>
              <div className="feature-content">
                <h4>Optimization Roadmap</h4>
                <p>Step-by-step instructions for making your website AI-cite-worthy. No technical skills needed.</p>
              </div>
            </div>

            <div className="feature-item">
              <span className="feature-icon">📈</span>
              <div className="feature-content">
                <h4>Weekly Citation Reports</h4>
                <p>Know exactly when, where, and how AI tools are recommending you. Share with your team.</p>
              </div>
            </div>

            <div className="feature-item">
              <span className="feature-icon">👀</span>
              <div className="feature-content">
                <h4>Competitor Monitoring</h4>
                <p>Track which AI queries mention competitors. Get alerts when they make moves.</p>
              </div>
            </div>

            <div className="feature-item">
              <span className="feature-icon">💬</span>
              <div className="feature-content">
                <h4>Priority Support</h4>
                <p>Direct access to our team. Questions answered within 4 hours.</p>
              </div>
            </div>
          </div>

          <div className="pricing-box">
            <div className="price">
              <span className="price-amount">$299</span>
              <span className="price-period">One-time payment</span>
            </div>
            <p className="future-price">(Future price: $599/year after early adopter period)</p>
            <button className="btn btn-primary btn-large">Claim Your Spot - $299</button>
          </div>
        </div>

        <div className="guarantee">
          <h3 className="guarantee-title">The Vibe Engine Guarantee</h3>
          <h4 className="guarantee-subtitle">See Results in 7 Days or Get Refunded + $50</h4>
          <p className="guarantee-text">
            We're confident you'll see measurable AI visibility improvements in your first week.
            If we don't show you at least 10 specific opportunities where AI <em>should</em> be citing
            your website, we'll refund your $299 <strong>and</strong> send you a $50 Amazon gift card
            for wasting your time.
          </p>
          <p className="guarantee-footer">Zero risk. Pure upside.</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
