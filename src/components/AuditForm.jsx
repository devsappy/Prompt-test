import { useState } from 'react';
import './AuditForm.css';

const AuditForm = () => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert(`Analyzing ${url}... (This is a demo)`);
    }, 2000);
  };

  return (
    <section className="audit-form-section">
      <div className="container">
        <h2 className="section-title">See What You're Missing (Free Audit)</h2>
        <p className="audit-subtitle">Enter your website below to discover:</p>

        <div className="benefits-grid">
          <div className="benefit-item">
            <span className="check-icon">✓</span>
            <p>Your current AI visibility score (0-100)</p>
          </div>
          <div className="benefit-item">
            <span className="check-icon">✓</span>
            <p>Exact queries where AI <em>should</em> mention you but doesn't</p>
          </div>
          <div className="benefit-item">
            <span className="check-icon">✓</span>
            <p>Which competitors are stealing your AI traffic</p>
          </div>
          <div className="benefit-item">
            <span className="check-icon">✓</span>
            <p>Estimated monthly visitors you're losing</p>
          </div>
        </div>

        <form className="audit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="url"
              className="url-input"
              placeholder="Enter Your Website URL (e.g., https://yoursite.com)"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? 'Analyzing...' : 'Get Free Audit'}
            </button>
          </div>
          <p className="form-note">No credit card. Results in 60 seconds.</p>
        </form>

        <div className="social-proof">
          <div className="proof-item">
            <span className="proof-icon">👤</span>
            <span className="proof-text">John from Austin just checked their score</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuditForm;
