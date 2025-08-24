import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  // State to track if user is logged in
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Check login status on component mount
  useEffect(() => {
    // Check if user is logged in (replace with your actual auth logic)
    const userData = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (userData && token) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUser(null);
    // Redirect to home page after logout
    window.location.href = '/';
  };

  // Handle dashboard access
  const handleDashboardAccess = () => {
    if (isLoggedIn) {
      // Redirect to your Space Spark dashboard
      window.open('https://space-spark-dashboard.vercel.app/', '_blank');
    } else {
      // Redirect to login if not authenticated
      window.location.href = '/login';
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm fixed-top">
      <div className="container-fluid px-3">
        {/* Brand/Logo */}
        <Link className="navbar-brand" to="/">
          <img 
            src="media/Images/logo.png"
            alt="Company Logo"
            className="d-inline-block align-text-top"
            style={{height: "40px", width: "auto"}}
          />
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Content */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <div className="navbar-nav ms-auto d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-1 gap-lg-3">
            
            {/* Navigation Links */}
            <Link className="nav-link fw-medium px-3 py-2" to="/about">
              About
            </Link>
            <Link className="nav-link fw-medium px-3 py-2" to="/products">
              Products
            </Link>
            <Link className="nav-link fw-medium px-3 py-2" to="/pricing">
              Pricing
            </Link>
            <Link className="nav-link fw-medium px-3 py-2" to="/support">
              Support
            </Link>
            
            {/* Dashboard Link - Only for logged-in users */}
            {isLoggedIn && (
              <button 
                onClick={handleDashboardAccess}
                className="nav-link btn btn-link fw-medium px-3 py-2 text-decoration-none"
                style={{border: 'none', background: 'none'}}
              >
                <i className="bi bi-speedometer2 me-1"></i>
                Dashboard
              </button>
            )}
            
            {/* Divider for mobile */}
            <hr className="w-100 d-lg-none my-2" />
            
            {/* Conditional Auth Section */}
            {!isLoggedIn ? (
              // Show Login/Signup dropdown for non-authenticated users
              <div className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle btn btn-outline-primary px-4 py-2 fw-medium d-flex align-items-center justify-content-between"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{minWidth: "120px"}}
                >
                  Account
                  <i className="bi bi-chevron-down ms-2"></i>
                </Link>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0" style={{minWidth: "160px"}}>
                  <li>
                    <Link className="dropdown-item py-2 px-3 d-flex align-items-center" to="/login">
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Login
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider my-1" /></li>
                  <li>
                    <Link className="dropdown-item py-2 px-3 d-flex align-items-center" to="/signup">
                      <i className="bi bi-person-plus me-2"></i>
                      Sign Up
                    </Link>
                  </li>
                </ul>
              </div>
            ) : (
              // Show User dropdown for authenticated users
              <div className="nav-item dropdown">
                <Link
                  className="nav-link dropdown-toggle d-flex align-items-center px-3 py-2"
                  to="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{textDecoration: 'none'}}
                >
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2" 
                       style={{width: "32px", height: "32px", fontSize: "14px"}}>
                    <i className="bi bi-person-fill"></i>
                  </div>
                  <span className="fw-medium">
                    {user?.name || user?.email || 'User'}
                  </span>
                  <i className="bi bi-chevron-down ms-2"></i>
                </Link>
                <ul className="dropdown-menu dropdown-menu-end shadow-sm border-0" style={{minWidth: "180px"}}>
                  <li>
                    <div className="dropdown-item-text px-3 py-2 bg-light">
                      <small className="text-muted">Signed in as</small><br/>
                      <strong>{user?.email || 'user@example.com'}</strong>
                    </div>
                  </li>
                  <li><hr className="dropdown-divider my-1" /></li>
                  <li>
                    <button 
                      onClick={handleDashboardAccess}
                      className="dropdown-item py-2 px-3 d-flex align-items-center"
                      style={{border: 'none', background: 'none', width: '100%'}}
                    >
                      <i className="bi bi-speedometer2 me-2"></i>
                      Dashboard
                    </button>
                  </li>
                  <li>
                    <Link className="dropdown-item py-2 px-3 d-flex align-items-center" to="/profile">
                      <i className="bi bi-person-circle me-2"></i>
                      Profile
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item py-2 px-3 d-flex align-items-center" to="/settings">
                      <i className="bi bi-gear me-2"></i>
                      Settings
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider my-1" /></li>
                  <li>
                    <button 
                      onClick={handleLogout}
                      className="dropdown-item py-2 px-3 d-flex align-items-center text-danger"
                      style={{border: 'none', background: 'none', width: '100%'}}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i>
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;