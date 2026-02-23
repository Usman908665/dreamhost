import React from 'react'

const Header = () => {
  return (
      <nav className="navbar navbar-expand-lg navbar-dark premium-navbar px-4 py-3">
      <div className="container-fluid">
        <a className="navbar-brand  text-black fw-bold fs-4" href="#">
          Dream Host
        </a>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center gap-3">

            <li className="nav-item">
              <a className="nav-link text-black nav-hover" href="#">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-black nav-hover" href="#">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-black nav-hover" href="#">Services</a>
            </li>

            <li className="nav-item">
              <a className="nav-link text-black nav-hover" href="#">Contact</a>
            </li>
            <li className="nav-item">
              <a className="btn premium-btn ms-2" href="#">
                Get Started
              </a>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Header;
