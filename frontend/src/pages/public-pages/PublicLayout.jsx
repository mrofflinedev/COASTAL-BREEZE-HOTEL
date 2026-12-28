import { Link } from 'react-router-dom';
import './PublicPages.css';

export default function PublicLayout({ children }) {
  return (
    <div className="public-wrapper">
      {/* Navbar with Logo */}
      <header className="public-navbar">
        <div className="navbar-container">
          <Link to="/" className="brand-logo">
            <img src="/images/logo.jpg" alt="Coastal Breeze Hotel Logo" />
            <span>Coastal Breeze Hotel</span>
          </Link>

          <nav className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact Us
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Page Content */}
      <main className="public-main">{children}</main>

      {/* Footer */}
      <footer className="public-footer">
        <div className="footer-container">
          {/* Column 1: Brand & Logo */}
          <div className="footer-col">
            <div className="brand-logo footer-brand">
              <img src="/images/logo.jpg" alt="Coastal Breeze Hotel Logo" />
              <span>Coastal Breeze Hotel</span>
            </div>
            <p>
              Serenity where the ocean meets luxury. Experience warm hospitality,
              scenic views, and unforgettable coastal comfort.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/gallery">Photo Gallery</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <p>Beachfront Drive, Coastal Bay, Kenya</p>
            <p>Phone: +254 700 123 456</p>
            <p>Email: reservations@coastalbreezehotel.com</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Coastal Breeze Hotel. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
