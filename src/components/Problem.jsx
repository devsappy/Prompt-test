import './Problem.css';

const Problem = () => {
  return (
    <section className="problem">
      <div className="container">
        <h2 className="section-title">The Problem You Didn't Know You Had</h2>
        <div className="problem-content">
          <p className="problem-text">Right now, thousands of people are asking AI tools about your industry.</p>
          <div className="ai-mentions">
            <div className="mention-item">
              <span className="ai-icon">🤖</span>
              <p>ChatGPT is giving them answers.</p>
            </div>
            <div className="mention-item">
              <span className="ai-icon">🔍</span>
              <p>Perplexity is recommending websites.</p>
            </div>
            <div className="mention-item">
              <span className="ai-icon">💬</span>
              <p>Claude is citing sources.</p>
            </div>
          </div>
          <div className="problem-highlight">
            <h3>But none of them are mentioning YOU.</h3>
          </div>
          <p className="problem-conclusion">
            While you've spent years optimizing for Google, a new game has started—and you're not even on the field.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Problem;
