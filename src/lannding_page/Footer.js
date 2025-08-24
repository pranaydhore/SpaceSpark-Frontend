import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Main Footer */}
      <footer className="bg-white border-top bt-5" style={{ borderColor: '#e6e9ec' }}>
        <div className="container py-5">
          <div className="row">
            
            {/* Brand Section */}
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="d-flex align-items-center mb-3">
                <span className="fs-4 me-2">⚡</span>
                <h4 className="fw-bold text-primary mb-0">Score Spark</h4>
              </div>
              <p className="text-muted small lh-base mb-3">
                India's smartest stock trading platform. Trade stocks, derivatives, commodities, and more at the lowest cost.
              </p>
              
              {/* Social Links */}
              <div className="d-flex gap-2">
                <a href="#" className="btn btn-outline-secondary btn-sm rounded-2" style={{ width: '36px', height: '36px' }}>
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="btn btn-outline-secondary btn-sm rounded-2" style={{ width: '36px', height: '36px' }}>
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" className="btn btn-outline-secondary btn-sm rounded-2" style={{ width: '36px', height: '36px' }}>
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="btn btn-outline-secondary btn-sm rounded-2" style={{ width: '36px', height: '36px' }}>
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="btn btn-outline-secondary btn-sm rounded-2" style={{ width: '36px', height: '36px' }}>
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>

            {/* Platform Section */}
            <div className="col-lg-2 col-md-6 mb-4">
              <h6 className="fw-semibold text-dark mb-3">Trading</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Equity Trading</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">F&O Trading</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Commodity Trading</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Currency Trading</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Mutual Funds</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">IPO</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Bonds & FDs</a></li>
              </ul>
            </div>

            {/* Features Section */}
            <div className="col-lg-2 col-md-6 mb-4">
              <h6 className="fw-semibold text-dark mb-3">Products</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">SparkTrade Pro</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Mobile App</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Web Trading</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">API Connect</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Portfolio Tracker</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Market Analysis</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Trading Tools</a></li>
              </ul>
            </div>

            {/* Support Section */}
            <div className="col-lg-2 col-md-6 mb-4">
              <h6 className="fw-semibold text-dark mb-3">Support</h6>
              <ul className="list-unstyled">
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Trading Guide</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Knowledge Base</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Video Tutorials</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Market Education</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Trading FAQs</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Customer Care</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Technical Support</a></li>
              </ul>
            </div>

            {/* Company Section */}
            <div className="col-lg-3 col-md-6 mb-4">
              <h6 className="fw-semibold text-dark mb-3">Company</h6>
              <ul className="list-unstyled mb-4">
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">About Score Spark</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Careers</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Press & Media</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Institutional Business</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">Partner with us</a></li>
                <li className="mb-2"><a href="#" className="text-decoration-none text-muted small">TradeTalk Blog</a></li>
              </ul>
              
              {/* Contact Info */}
              <div className="small text-muted">
                <p className="mb-1"><strong>Score Spark Securities Pvt. Ltd.</strong></p>
                <p className="mb-1">SEBI Registration: INZ000123456</p>
                <p className="mb-1">BSE: 12345 | NSE: 12345 | MCX: 12345</p>
                <p className="mb-1">📞 +91 80 4567 8900</p>
                <p className="mb-0">✉️ support@scorespark.in</p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Detailed Disclaimers Section */}
      <div className="bg-light border-top" style={{ borderColor: '#e6e9ec' }}>
        <div className="container py-4">
          
          {/* Important Information */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="alert alert-light border-start border-primary border-4" role="alert">
                <h6 className="fw-semibold text-dark mb-2">Important Information</h6>
                <p className="small text-muted mb-2">
                  Score Spark Securities Pvt. Ltd. is a SEBI registered stockbroker and depository participant with BSE, NSE, and MCX. 
                  We provide brokerage services for equity, derivatives, commodity, and currency trading along with investment advisory services.
                </p>
                <p className="small text-muted mb-0">
                  Investment in securities market is subject to market risks. Please read all the related documents carefully before investing. 
                  Past performance is not indicative of future results.
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Disclaimers */}
          <div className="row">
            <div className="col-lg-6 mb-3">
              <h6 className="fw-semibold text-dark small mb-2">SEBI Compliance & Risk Disclosure</h6>
              <p className="small text-muted mb-2">
                Score Spark Securities is a registered member of BSE (Cash & F&O), NSE (Cash & F&O), and MCX (Commodity Derivatives). 
                SEBI Registration Number: INZ000123456. Compliance Officer: Rajesh Kumar (+91 80 4567 8901).
              </p>
              <p className="small text-muted mb-0">
                Trading in stock market is subject to market risks. Derivatives trading has an additional risk of unlimited losses. 
                Please ensure you understand the risks before trading. Score Spark does not guarantee profits or returns.
              </p>
            </div>
            
            <div className="col-lg-6 mb-3">
              <h6 className="fw-semibold text-dark small mb-2">Depository Services & Charges</h6>
              <p className="small text-muted mb-2">
                Score Spark is a depository participant with NSDL (DP ID: IN123456) and CDSL (DP ID: 12345678). We offer demat account 
                services with competitive annual maintenance charges and transparent transaction fees.
              </p>
              <p className="small text-muted mb-0">
                Brokerage charges are subject to SEBI regulations. Equity delivery trades are charged at ₹0 brokerage. Intraday and F&O 
                trades are charged at ₹20 per order or 0.03% (whichever is lower).
              </p>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-6 mb-3">
              <h6 className="fw-semibold text-dark small mb-2">Investment Advisory & Research</h6>
              <p className="small text-muted mb-0">
                Our research reports and investment recommendations are based on fundamental and technical analysis. These are for 
                informational purposes only and should not be construed as investment advice. We recommend consulting with a qualified 
                financial advisor before making investment decisions.
              </p>
            </div>
            
            <div className="col-lg-6 mb-3">
              <h6 className="fw-semibold text-dark small mb-2">Grievance Redressal</h6>
              <p className="small text-muted mb-0">
                For any complaints or grievances, please contact our customer care at +91 80 4567 8900 or email complaints@scorespark.in. 
                If not satisfied with our response, you can escalate to BSE (ID: 12345), NSE (Token: 12345), or SEBI (SCORES portal).
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-white border-top py-3" style={{ borderColor: '#e6e9ec' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-8 col-md-6">
              <div className="d-flex flex-wrap align-items-center gap-3">
                <p className="small text-muted mb-0">© {currentYear} Score Spark Securities Pvt. Ltd. All rights reserved.</p>
                <div className="d-flex flex-wrap gap-3">
                  <a href="#" className="small text-muted text-decoration-none">Privacy Policy</a>
                  <a href="#" className="small text-muted text-decoration-none">Terms & Conditions</a>
                  <a href="#" className="small text-muted text-decoration-none">Disclosure</a>
                  <a href="#" className="small text-muted text-decoration-none">For Investor's Attention</a>
                  <a href="#" className="small text-muted text-decoration-none">Investor Charter</a>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 text-md-end">
              <div className="d-flex align-items-center justify-content-md-end gap-2">
                <span className="small text-muted">Proudly Made in India</span>
                <span>🇮🇳</span>
              </div>
              <div className="small text-muted mt-1">
                CIN: U67120KA2020PTC123456 | SEBI: INZ000123456
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style>{`
        .btn-outline-secondary:hover {
          background-color: #0d6efd;
          border-color: #0d6efd;
          color: white;
          transform: translateY(-2px);
          transition: all 0.3s ease;
        }
        
        a.text-muted:hover {
          color: #0d6efd !important;
          transition: color 0.3s ease;
        }
        
        .border-4 {
          border-width: 4px !important;
        }
        
        .alert-light {
          background-color: #f8f9fa;
          border-color: #e9ecef;
        }
      `}</style>
    </>
  );
};

export default Footer;