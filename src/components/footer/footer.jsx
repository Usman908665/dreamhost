import React from 'react';

const Footer = () => {
  return (
 <footer className="footer mt-5 pt-5 pb-3">
      <div className="container">

        <div className="row">

          {/* Brand */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold text-primary">Dream Host</h5>
            <p className="text-muted">
              Fast, secure, and reliable hosting solutions to power your online presence.
            </p>
          </div>

          {/* Links */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="footer-link">Home</a></li>
              <li><a href="#" className="footer-link">About</a></li>
              <li><a href="#" className="footer-link">Services</a></li>
              <li><a href="#" className="footer-link">Contact</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h6 className="fw-bold mb-3">Contact</h6>
            <p className="text-muted mb-1">Email: support@dreamhost.com</p>
            <p className="text-muted">Phone: +123 456 7890</p>
          </div>

        </div>

        {/* Bottom */}
        <div className="text-center pt-3 border-top">
          <p className="mb-0 text-muted">
            © {new Date().getFullYear()} Dream Host. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
