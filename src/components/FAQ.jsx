import { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Is this legal/ethical?",
      answer: "Absolutely. We don't manipulate AI systems—we optimize your legitimate content to be discoverable and cite-worthy. Think of it as \"SEO for AI search.\""
    },
    {
      question: "How is this different from regular SEO?",
      answer: "Google ranks based on keywords and backlinks. AI cites based on authority, structure, and contextual relevance. Completely different optimization strategies."
    },
    {
      question: "Will this work for my industry?",
      answer: "If people ask AI questions about your industry, yes. We've worked with SaaS, e-commerce, services, B2B, and B2C businesses."
    },
    {
      question: "Is this a subscription?",
      answer: "No. One-time payment of $299 gives you lifetime access to the platform, all features, and updates."
    },
    {
      question: "How long until I see results?",
      answer: "Most clients see their first AI citation within 14-21 days. Your dashboard shows progress daily."
    },
    {
      question: "What if I'm not technical?",
      answer: "Our roadmap gives you plain-English instructions. Plus, you get direct access to our team for support."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq">
      <div className="container">
        <h2 className="section-title">FAQ: Your Questions Answered</h2>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item ${openIndex === index ? 'active' : ''}`}
              onClick={() => toggleFAQ(index)}
            >
              <div className="faq-question">
                <h3>Q: {faq.question}</h3>
                <span className="faq-toggle">{openIndex === index ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">
                <p>A: {faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
