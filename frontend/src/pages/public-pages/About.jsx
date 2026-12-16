import { Link } from 'react-router-dom';
import PublicLayout from './PublicLayout';
import './PublicPages.css';

export default function About() {
  return (
    <PublicLayout>
      <div className="about-page">
        {/* 1. Header Banner */}
        <section className="about-header">
          <h1>About Coastal Breeze Hotel</h1>
          <p>Experience coastal comfort, warm hospitality, and breathtaking ocean views.</p>
        </section>

        {/* 2. Hotel Story & Image */}
        <section className="about-story">
          <div className="story-text">
            <h2>Our Story</h2>
            <p>
              Coastal Breeze Hotel was founded to offer travelers a peaceful seaside escape
              blending modern luxury with authentic coastal charm. Whether you are visiting
              for leisure, a family getaway, or a business conference, our team ensures every
              stay feels effortless.
            </p>
            <Link to="/contact" className="btn btn-gold">
              Get in Touch
            </Link>
          </div>
          <div className="story-image">
            <img src="/images/ambience.jpg" alt="Coastal Breeze Hotel Lounge" loading="lazy" decoding="async" />
          </div>
        </section>

        {/* 3. Mission & Vision */}
        <section className="mission-vision">
          <div className="card">
            <h3>Our Mission</h3>
            <p>
              To deliver memorable hospitality through personalized service, spotless rooms,
              and locally inspired cuisine.
            </p>
          </div>
          <div className="card">
            <h3>Our Vision</h3>
            <p>
              To be the premier coastal destination recognized for guest satisfaction,
              sustainability, and serene luxury.
            </p>
          </div>
        </section>

        {/* 4. Why Choose Us */}
        <section className="why-choose-us">
          <h2>Why Stay With Us</h2>
          <div className="features-grid">
            <div className="card feature-item">
              <h4>Oceanfront Access</h4>
              <p>Steps away from serene beaches and scenic coastal views.</p>
            </div>
            <div className="card feature-item">
              <h4>24/7 Guest Support</h4>
              <p>Dedicated concierge and front-desk assistance around the clock.</p>
            </div>
            <div className="card feature-item">
              <h4>Fine Dining & Lounge</h4>
              <p>Fresh seafood, local delicacies, and refreshing coastal drinks.</p>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
