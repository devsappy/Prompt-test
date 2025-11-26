import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "We went from 0 ChatGPT citations to 43 in the first month. Traffic is up 23%, and these visitors convert 2x better because they come pre-educated.",
      author: "Sarah Chen",
      role: "SaaS Founder",
      avatar: "👩‍💼"
    },
    {
      quote: "I checked my competitors. They're all invisible in AI too. Being first gives us a 6-month head start minimum.",
      author: "Marcus Rodriguez",
      role: "E-commerce",
      avatar: "👨‍💼"
    },
    {
      quote: "The ROI was instant. One client found us through Perplexity and paid 10x the cost of Vibe Engine.",
      author: "Jennifer Park",
      role: "Agency Owner",
      avatar: "👩‍💻"
    }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">Real Results From Real Businesses</h2>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="quote-icon">"</div>
              <p className="testimonial-quote">{testimonial.quote}</p>
              <div className="testimonial-author">
                <span className="author-avatar">{testimonial.avatar}</span>
                <div className="author-info">
                  <div className="author-name">{testimonial.author}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
