// About.js
import React from "react";
import "./Team.css";

function Team() {
  return (
    <div className="about-page">
      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">1.5M+</div>
              <div className="stat-label">Active Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">₹0</div>
              <div className="stat-label">Account Opening</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">₹20</div>
              <div className="stat-label">Per Trade</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <section className="ceo-section">
        <div className="container">
          <div className="ceo-content">
            {/* CEO Image - Left */}
            <div className="ceo-image-container">
              <div className="ceo-image-wrapper">
                <div className="ceo-image-inner">
                  <div className="ceo-section text-center">
                    <img
                      src={"./media/Images/profile image.jpg"}
                      alt="CEO"
                      className="img-fluid rounded shadow-sm"
                      style={{ width: "250px", borderRadius: "10px" }}
                    />
                    {/* <h4 className="mt-3">CEO</h4> */}
                  </div>
                </div>
              </div>
              <h3 className="ceo-name">Pranay Dhore</h3>
              <p className="ceo-title">Founder & CEO</p>
            </div>

            {/* CEO Details - Right */}
            <div className="ceo-details">
              <h2 className="section-title">Sparking Trading Excellence</h2>
              <div className="ceo-bio">
                <p>
                  With over 15 years of experience in financial technology and
                  algorithmic trading, Arjun founded ScoreSpark with a vision to
                  democratize smart trading tools for every investor. His
                  expertise in quantitative analysis and market microstructure
                  has been instrumental in building India's most intelligent
                  trading platform.
                </p>
                <p>
                  Under his leadership, ScoreSpark has revolutionized how
                  traders approach the markets with AI-powered insights,
                  real-time scoring algorithms, and intuitive analytics. Arjun
                  believes that every trader deserves access to
                  institutional-grade tools and market intelligence.
                </p>
                <p className="quote">
                  "We're not just building a trading platform; we're creating a
                  spark that ignites trader potential. Our algorithms don't just
                  execute trades—they score opportunities and illuminate the
                  path to profitable decisions."
                </p>
              </div>

              {/* Achievement badges */}
              <div className="achievement-badges">
                <span className="badge badge-blue">Algo Trading Expert</span>
                <span className="badge badge-green">AI Pioneer</span>
                <span className="badge badge-purple">Fintech Innovator</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="container">
          <div className="mission-header">
            <h2 className="section-title">Our Mission</h2>
          </div>
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-icon icon-blue">
                <div className="icon-shape rotated"></div>
              </div>
              <h3 className="mission-title">Smart Analytics</h3>
              <p className="mission-description">
                AI-powered market scoring and real-time analytics that help you
                identify high-probability trading opportunities before they
                spark.
              </p>
            </div>

            <div className="mission-card">
              <div className="mission-icon icon-green">
                <div className="icon-shape"></div>
              </div>
              <h3 className="mission-title">Lightning Execution</h3>
              <p className="mission-description">
                Ultra-low latency trading infrastructure with
                institutional-grade execution speeds that capture market
                movements in milliseconds.
              </p>
            </div>

            <div className="mission-card">
              <div className="mission-icon icon-purple">
                <div className="icon-shape"></div>
              </div>
              <h3 className="mission-title">Trader Focused</h3>
              <p className="mission-description">
                Built by traders, for traders. Every feature is designed to
                enhance your trading performance and maximize your profit
                potential.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to spark your trading success?</h2>
            <p className="cta-subtitle">
              Join thousands of traders who've ignited their potential with
              ScoreSpark
            </p>
            <button
              className="p-2 btn btn-primary fs-5 mb-5"
              style={{ margin: "0 auto", width: "20%", display: "block" }}
              onClick={() =>
                (window.location.href =
                  "https://space-spark-frontend.vercel.app/signup")
              }
            >
              Signup Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Team;
