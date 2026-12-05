// src/components/Header.jsx
import { Link } from "react-router-dom";
import logo from "./a84bcafe-ff90-4fbd-bff8-3be61368a827.png";

function Header() {
  return (
    <header className="navbar navbar-expand-lg shadow-sm fixed-top custom-navbar">
      <div className="container">

        <Link to="/" className="navbar-brand d-flex align-items-center text-white">
          <img
            src={logo}
            alt="Logo"
            width="40"
            height="40"
            className="d-inline-block align-top me-2"
          />
          MyApps
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/" className="nav-link text-white px-3 py-2">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/FeaturesSection" className="nav-link text-white px-3 py-2">
              FeaturesSection
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/About" className="nav-link text-white px-3 py-2">
              About
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/Contact" className="nav-link text-white px-3 py-2">
              Contact
              </Link>
            </li>
           
           
          </ul>
        </div>

      </div>

      {/* CSS الخاص بالشفافية */}
      <style>{`
        .custom-navbar {
          background: rgba(0, 0, 0, 0.5); /* شفافية 50% */
          backdrop-filter: blur(6px);     /* يشبه شفافية iOS */
          -webkit-backdrop-filter: blur(6px);
        }
      `}</style>

    </header>
  );
}

export default Header;

