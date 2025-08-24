import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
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

        {/* Collapsible Content - All items aligned to right */}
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
            
            {/* Divider for mobile */}
            <hr className="w-100 d-lg-none my-2" />
            
            {/* Auth Dropdown */}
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
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
