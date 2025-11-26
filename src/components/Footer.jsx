import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-cta">
          <h2>Get Started in 60 Seconds</h2>
          <div className="steps">
            <div className="step"><strong>Step 1:</strong> Enter your website below</div>
            <div className="step"><strong>Step 2:</strong> See your free visibility audit</div>
            <div className="step"><strong>Step 3:</strong> Choose to claim early adopter access ($299)</div>
          </div>

          <div className="footer-form">
            <input
              type="url"
              className="url-input"
              placeholder="Enter Your Website URL"
            />
            <button className="btn btn-primary">Get Free Audit</button>
          </div>

          <p className="guarantee-badge">🔒 Secure Payment | 30-day money-back guarantee + $50 bonus if not satisfied</p>
        </div>

        <div className="footer-info">
          <div className="footer-contact">
            <p><strong>Questions?</strong> Email: support@vibeengine.ai</p>
          </div>
          <div className="footer-alert">
            <p className="limited-spots">Limited to first 100 early adopters at this price.</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Vibe Engine AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
