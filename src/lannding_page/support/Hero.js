import React, { useState } from 'react';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const supportCategories = [
    { id: 'all', name: 'All Topics' },
    { id: 'trading', name: 'Trading' },
    { id: 'account', name: 'Account' },
    { id: 'payments', name: 'Payments' },
    { id: 'platform', name: 'Platform' },
    { id: 'security', name: 'Security' }
  ];

  const faqData = [
    {
      category: 'trading',
      question: 'How do I place my first trade on ScoreSpark?',
      answer: 'Log in to your account, navigate to the trading terminal, select the stock, enter quantity, choose order type (Market/Limit), and click Buy/Sell.'
    },
    {
      category: 'trading',
      question: 'What are the different order types available?',
      answer: 'ScoreSpark offers Market, Limit, Stop Loss, Stop Loss Market, Cover Order, and Bracket Order types for different trading strategies.'
    },
    {
      category: 'account',
      question: 'How long does account opening take?',
      answer: 'Account opening typically takes 1-2 business days after document verification. You\'ll receive login credentials via email once approved.'
    },
    {
      category: 'account',
      question: 'What documents are required for account opening?',
      answer: 'You need PAN card, Aadhaar card, bank account details, and a cancelled cheque or bank statement for account opening.'
    },
    {
      category: 'payments',
      question: 'What are the charges for trading?',
      answer: 'Equity delivery is free, Intraday and F&O trades are ₹20 per order. No hidden charges or percentage-based brokerage.'
    },
    {
      category: 'payments',
      question: 'How do I add funds to my account?',
      answer: 'Use NEFT, RTGS, IMPS, or UPI to transfer funds. Funds are available instantly with UPI and within 30 minutes for other methods.'
    },
    {
      category: 'platform',
      question: 'Is there a mobile app available?',
      answer: 'Yes, ScoreSpark mobile app is available for iOS and Android with full trading capabilities and real-time market data.'
    },
    {
      category: 'security',
      question: 'How secure is my data and funds?',
      answer: 'We use bank-grade security, 2FA authentication, and your funds are held in segregated accounts with SEBI-registered depositories.'
    }
  ];

  const filteredFaqs = activeCategory === 'all' 
    ? faqData 
    : faqData.filter(faq => faq.category === activeCategory);

  const quickActions = [
    {
      title: 'Account Opening',
      description: 'Open your trading account in minutes',
      color: 'primary'
    },
    {
      title: 'Trading Guides',
      description: 'Learn to trade like a pro',
      color: 'success'
    },
    {
      title: 'Platform Tutorial',
      description: 'Master the trading platform',
      color: 'info'
    },
    {
      title: 'Market Data',
      description: 'Understanding charts & indicators',
      color: 'warning'
    }
  ];

  return (
    <>
      {/* Bootstrap CSS */}
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap-icons/1.10.0/font/bootstrap-icons.min.css"
        rel="stylesheet"
      />
      
      <style>{`
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background-color: #f8f9fa;
        }
        .hero-gradient {
          background: linear-gradient(135deg, #387ed1 0%, #4a90e2 100%);
        }
        .card-hover:hover {
          transform: translateY(-5px);
          transition: all 0.3s ease;
        }
        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          display: inline-block;
          margin-right: 8px;
        }
        .faq-item {
          border: 1px solid #dee2e6;
          border-radius: 8px;
          margin-bottom: 1rem;
        }
        .faq-button {
          background: none;
          border: none;
          width: 100%;
          text-align: left;
          padding: 1rem;
          font-weight: 600;
        }
        .faq-button:focus {
          box-shadow: none;
        }
        .category-btn {
          border: 1px solid #dee2e6;
          background: white;
          color: #6c757d;
          margin: 0.25rem;
          transition: all 0.3s ease;
        }
        .category-btn.active {
          background: #387ed1;
          color: white;
          border-color: #387ed1;
        }
        .category-btn:hover:not(.active) {
          background: #e9ecef;
        }
        .search-input {
          border-radius: 50px;
          padding-left: 3rem;
        }
        .search-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #6c757d;
        }
      `}</style>

        {/* Hero Section */}
        <section className="hero-gradient text-white py-5 mt-5">
          <div className="container">
            <div className="row justify-content-center text-center">
              <div className="col-lg-8">
                <h1 className="display-4 fw-light mb-3">How can we help you?</h1>
                <p className="fs-5 mb-4 opacity-75">Get instant answers to your questions</p>
                
                {/* Search Bar */}
                <div className="position-relative mx-auto" style={{maxWidth: '600px'}}>
                  <i className="bi bi-search search-icon"></i>
                  <input
                    type="text"
                    className="form-control form-control-lg search-input"
                    placeholder="Search for help topics, guides, or FAQs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Options */}
        <section className="py-5 bg-white">
          <div className="container">
            <h2 className="text-center mb-5">Get in Touch</h2>
            <div className="row g-4">
              <div className="col-md-4">
                <div className="card h-100 text-center card-hover border-0 shadow-sm">
                  <div className="card-body p-4">
                    <i className="bi bi-telephone fs-1 text-primary mb-3"></i>
                    <h5 className="card-title">Call Support</h5>
                    <p className="card-text text-muted">Mon to Fri: 8 AM to 8 PM</p>
                    <a href="tel:+91-80-40402020" className="btn btn-outline-primary">
                      +91-80-4040-2020
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="card h-100 text-center card-hover border-0 shadow-sm">
                  <div className="card-body p-4">
                    <i className="bi bi-envelope fs-1 text-success mb-3"></i>
                    <h5 className="card-title">Email Support</h5>
                    <p className="card-text text-muted">We'll respond within 24 hours</p>
                    <a href="mailto:support@scorespark.com" className="btn btn-outline-success">
                      support@scorespark.com
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="col-md-4">
                <div className="card h-100 text-center card-hover border-0 shadow-sm">
                  <div className="card-body p-4">
                    <i className="bi bi-chat-dots fs-1 text-info mb-3"></i>
                    <h5 className="card-title">Live Chat</h5>
                    <p className="card-text text-muted">Get instant help online</p>
                    <button className="btn btn-info text-white">
                      Start Chat
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-5 bg-light">
          <div className="container">
            <h2 className="text-center mb-5">Quick Help</h2>
            <div className="row g-4">
              {quickActions.map((action, index) => (
                <div key={index} className="col-md-6 col-lg-3">
                  <div className="card h-100 card-hover border-0 shadow-sm">
                    <div className="card-body p-4">
                      <div className={`badge bg-${action.color} fs-6 mb-3 p-2`}>
                        <i className="bi bi-lightbulb"></i>
                      </div>
                      <h6 className="card-title">{action.title}</h6>
                      <p className="card-text text-muted small">{action.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-5 bg-white">
          <div className="container">
            <h2 className="text-center mb-5">Frequently Asked Questions</h2>
            
            {/* Category Filter */}
            <div className="text-center mb-5">
              {supportCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`btn category-btn ${activeCategory === category.id ? 'active' : ''}`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <div className="row justify-content-center">
              <div className="col-lg-8">
                {filteredFaqs.map((faq, index) => (
                  <div key={index} className="faq-item">
                    <button
                      className="faq-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#faq${index}`}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <span>{faq.question}</span>
                        <i className="bi bi-chevron-down"></i>
                      </div>
                    </button>
                    <div className="collapse" id={`faq${index}`}>
                      <div className="p-3 border-top text-muted">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Status & Updates */}
        <section className="py-5 bg-light">
          <div className="container">
            <div className="row g-4">
              <div className="col-md-6">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center mb-4">
                      <i className="bi bi-clock text-success me-3 fs-4"></i>
                      <h5 className="mb-0">System Status</h5>
                    </div>
                    <div className="mb-3 d-flex justify-content-between">
                      <span>Trading Platform</span>
                      <span className="text-success fw-medium">
                        <span className="status-dot bg-success"></span>Operational
                      </span>
                    </div>
                    <div className="mb-3 d-flex justify-content-between">
                      <span>Market Data</span>
                      <span className="text-success fw-medium">
                        <span className="status-dot bg-success"></span>Operational
                      </span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>Payment Gateway</span>
                      <span className="text-success fw-medium">
                        <span className="status-dot bg-success"></span>Operational
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center mb-4">
                      <i className="bi bi-file-text text-primary me-3 fs-4"></i>
                      <h5 className="mb-0">Latest Updates</h5>
                    </div>
                    <div className="mb-3 border-start border-primary border-3 ps-3">
                      <p className="mb-1 fw-medium">New AI-powered insights feature launched</p>
                      <small className="text-muted">Dec 15, 2024</small>
                    </div>
                    <div className="mb-3 border-start border-success border-3 ps-3">
                      <p className="mb-1 fw-medium">Mobile app performance improvements</p>
                      <small className="text-muted">Dec 10, 2024</small>
                    </div>
                    <div className="border-start border-info border-3 ps-3">
                      <p className="mb-1 fw-medium">Enhanced security features added</p>
                      <small className="text-muted">Dec 5, 2024</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
    </>
  );
};

export default Home;