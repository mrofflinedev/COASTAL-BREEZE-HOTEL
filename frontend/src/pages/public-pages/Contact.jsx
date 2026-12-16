import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import PublicLayout from './PublicLayout';
import './PublicPages.css';

export default function Contact() {
  const location = useLocation();
  const passedBooking = location.state || {};

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: passedBooking.checkIn ? 'Room Reservation' : 'General Inquiry',
    message: passedBooking.checkIn
      ? `I would like to inquire about availability from ${passedBooking.checkIn} to ${passedBooking.checkOut} for ${passedBooking.guests} guest(s).`
      : '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PublicLayout>
      <div className="contact-page">
        <section className="about-header">
          <h1>Contact & Reservations</h1>
          <p>Reach out to our front desk for bookings, event inquiries, or travel assistance.</p>
        </section>

        <div className="contact-grid">
          {/* Left Column: Hotel Details */}
          <div className="card contact-info">
            <h2>Get in Touch</h2>
            <p>
              Our hospitality team is available 24/7 to help plan your stay at Coastal Breeze Hotel.
            </p>

            <div className="info-item">
              <h4>Location</h4>
              <p>Beachfront Drive, Coastal Bay, Kenya</p>
            </div>

            <div className="info-item">
              <h4>Reservations & Front Desk</h4>
              <p>+254 700 123 456</p>
              <p>reservations@coastalbreezehotel.com</p>
            </div>

            <div className="info-item">
              <h4>Check-In / Check-Out</h4>
              <p>Check-In: From 2:00 PM</p>
              <p>Check-Out: Until 11:00 AM</p>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="card contact-form-card">
            <h2>Send Us a Message</h2>

            {submitted && (
              <div className="success-banner">
                Thank you, <strong>{formData.fullName}</strong>! Your inquiry has been received. Our team will contact you shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="+254 7XX XXX XXX"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="inquiryType">Inquiry Type</label>
                <select
                  id="inquiryType"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                >
                  <option value="Room Reservation">Room Reservation</option>
                  <option value="Conference & Events">Conference & Events</option>
                  <option value="Dining & Spa">Dining & Spa</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message / Special Requests</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Tell us about your preferred dates, room type, or special requests..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-gold">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
