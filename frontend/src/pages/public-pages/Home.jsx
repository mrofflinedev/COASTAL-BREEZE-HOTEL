import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PublicLayout from './PublicLayout';
import './PublicPages.css';

export default function Home() {
  const navigate = useNavigate();

  const [bookingSearch, setBookingSearch] = useState({
    checkIn: '',
    checkOut: '',
    guests: '2',
  });

  const handleChange = (e) => {
    setBookingSearch({
      ...bookingSearch,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/contact', { state: bookingSearch });
  };

  return (
    <PublicLayout>
      <div className="home-page">
        {/* 1. Hero Section */}
        <section
          className="hero-banner"
          style={{
            backgroundImage: `linear-gradient(rgba(10, 25, 49, 0.68), rgba(10, 25, 49, 0.68)), url('/images/ambience.jpg')`,
          }}
        >
          <div className="hero-content">
            <span className="hero-badge">Welcome to Coastal Breeze Hotel</span>
            <h1>Serenity Where the Ocean Meets Luxury</h1>
            <p>
              Wake up to gentle sea breezes, golden sunrises, and world-class hospitality tailored for your ultimate relaxation.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-gold">
                Book Your Stay
              </Link>
              <Link to="/gallery" className="btn">
                Explore Gallery
              </Link>
            </div>
          </div>
        </section>

        {/* 2. Quick Availability Bar */}
        <section className="availability-wrapper">
          <form className="card availability-bar" onSubmit={handleSearch}>
            <div className="form-group">
              <label htmlFor="checkIn">Check-In</label>
              <input
                type="date"
                id="checkIn"
                name="checkIn"
                value={bookingSearch.checkIn}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="checkOut">Check-Out</label>
              <input
                type="date"
                id="checkOut"
                name="checkOut"
                value={bookingSearch.checkOut}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="guests">Guests</label>
              <select
                id="guests"
                name="guests"
                value={bookingSearch.guests}
                onChange={handleChange}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4+ Guests</option>
              </select>
            </div>

            <button type="submit" className="btn btn-gold search-btn">
              Check Availability
            </button>
          </form>
        </section>

        {/* 3. Featured Rooms Preview */}
        <section className="section-container">
          <div className="section-heading">
            <h2>Featured Rooms & Suites</h2>
            <p>Thoughtfully designed spaces crafted for comfort and ocean views.</p>
          </div>

          <div className="rooms-grid">
            <div className="card room-card">
              <img src="/images/nice_rooms.jpg" alt="Standard Garden Room" loading="lazy" decoding="async" />
              <div className="room-details">
                <span className="room-price">KES 8,500 / night</span>
                <h3>Standard Garden Room</h3>
                <p>Cozy queen bed, private balcony overlooking lush tropical gardens, and high-speed Wi-Fi.</p>
                <Link to="/contact" className="btn">
                  Reserve Room
                </Link>
              </div>
            </div>

            <div className="card room-card">
              <img src="/images/sittingrooms.jpg" alt="Deluxe Ocean View" loading="lazy" decoding="async" />
              <div className="room-details">
                <span className="room-price">KES 14,000 / night</span>
                <h3>Deluxe Ocean View</h3>
                <p>Panoramic sea views, king-sized bed, rainfall shower, and complimentary breakfast buffet.</p>
                <Link to="/contact" className="btn btn-gold">
                  Reserve Room
                </Link>
              </div>
            </div>

            <div className="card room-card">
              <img src="/images/bedroom.jpg" alt="Royal Coastal Suite" loading="lazy" decoding="async" />
              <div className="room-details">
                <span className="room-price">KES 22,500 / night</span>
                <h3>Royal Coastal Suite</h3>
                <p>Spacious living lounge, private terrace, soaking tub, and priority airport transfer.</p>
                <Link to="/contact" className="btn">
                  Reserve Room
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Signature Amenities */}
        <section className="section-container">
          <div className="section-heading">
            <h2>Hotel Amenities</h2>
            <p>Everything you need for a seamless coastal getaway.</p>
          </div>

          <div className="features-grid">
            <div className="card feature-item">
              <h4>Infinity Pool</h4>
              <p>Relax poolside with panoramic views of the horizon and fresh refreshments.</p>
            </div>
            <div className="card feature-item">
              <h4>Seaside Restaurant</h4>
              <p>Enjoy freshly caught seafood, Swahili coastal dishes, and international cuisine.</p>
            </div>
            <div className="card feature-item">
              <h4>Conference & Events</h4>
              <p>Modern halls and beachfront setups for corporate retreats and weddings.</p>
            </div>
            <div className="card feature-item">
              <h4>Free High-Speed Wi-Fi</h4>
              <p>Stay connected across all rooms, lounges, and outdoor terraces.</p>
            </div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
