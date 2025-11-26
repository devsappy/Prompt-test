import './HowItWorks.css';

const HowItWorks = () => {
  const steps = [
    {
      week: 'Week 1',
      title: 'Discovery',
      description: 'We scan 100+ AI platforms to see how visible you are today. You\'ll see exactly which queries mention competitors instead of you—and why.',
      icon: '🔍'
    },
    {
      week: 'Week 2-3',
      title: 'Optimization',
      description: 'Our AI optimization engine restructures your website presence for AI discovery. We make you cite-worthy in ChatGPT, quotable in Perplexity, and reference-ready in Claude.',
      icon: '⚡'
    },
    {
      week: 'Week 4+',
      title: 'Domination',
      description: 'Watch your AI citations grow. Track every mention. See real traffic from AI-sourced visitors who already trust you before clicking.',
      icon: '📈'
    }
  ];

  return (
    <section className="how-it-works">
      <div className="container">
        <h2 className="section-title">How Vibe Engine AI Works</h2>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-icon">{step.icon}</div>
              <div className="step-week">{step.week}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
              {index < steps.length - 1 && <div className="step-arrow">→</div>}
            </div>
          ))}
        </div>

        <div className="cta-container">
          <button className="btn btn-primary btn-large">Get Started - $299 One-Time</button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
