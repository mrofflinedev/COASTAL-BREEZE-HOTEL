import { useState } from 'react';
import PublicLayout from './PublicLayout';
import './PublicPages.css';

const galleryItems = [
  // Exterior & Ambience
  { id: 1, title: 'Hotel Overview', category: 'Exterior', src: '/images/hotel_overview.jpg' },
  { id: 2, title: 'Front View', category: 'Exterior', src: '/images/frontview.jpg' },
  { id: 3, title: 'Evening Ambience', category: 'Exterior', src: '/images/ambience.jpg' },
  { id: 4, title: 'Coastal Grounds', category: 'Exterior', src: '/images/background.jpg' },

  // Rooms & Suites
  { id: 5, title: 'Ambient Suite', category: 'Rooms', src: '/images/ambientroom.jpg' },
  { id: 6, title: 'Master Bedroom', category: 'Rooms', src: '/images/bedroom.jpg' },
  { id: 7, title: 'Comfort Room', category: 'Rooms', src: '/images/comfortrooms.jpg' },
  { id: 8, title: 'Comfy King Beds', category: 'Rooms', src: '/images/comfybeds.jpg' },
  { id: 9, title: 'Deluxe Rooms', category: 'Rooms', src: '/images/nice_rooms.jpg' },
  { id: 10, title: 'Luxury Bedding', category: 'Rooms', src: '/images/quality%20beds.jpg' },

  // Pool & Relaxation
  { id: 11, title: 'Swimming Pool', category: 'Pool & Lounge', src: '/images/swimmingpool.jpg' },
  { id: 12, title: 'Aerial Pool View', category: 'Pool & Lounge', src: '/images/swimmingpool_ariel.jpg' },
  { id: 13, title: 'Pool Overview', category: 'Pool & Lounge', src: '/images/swimmingovwerview.jpg' },
  { id: 14, title: 'Poolside Vista', category: 'Pool & Lounge', src: '/images/swimmingpoolview.jpg' },
  { id: 15, title: 'Coastal Resting Lounge', category: 'Pool & Lounge', src: '/images/restingplace.jpg' },
  { id: 16, title: 'Garden Relaxation Area', category: 'Pool & Lounge', src: '/images/restingplacetwo.jpg' },
  { id: 17, title: 'Executive Sitting Rooms', category: 'Pool & Lounge', src: '/images/sittingrooms.jpg' },
  { id: 18, title: 'Lounge Seating', category: 'Pool & Lounge', src: '/images/quality%20seats.jpg' },

  // Dining
  { id: 19, title: 'Coastal Cuisine & Dining', category: 'Dining', src: '/images/qualityfoods.jpg' },
];

const categories = ['All', 'Rooms', 'Pool & Lounge', 'Dining', 'Exterior'];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeImage, setActiveImage] = useState(null);

  const filteredItems =
    selectedCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <PublicLayout>
      <div className="gallery-page">
        <section className="about-header">
          <h1>Photo Gallery</h1>
          <p>Explore our rooms, coastal dining, swimming pool, and serene beachfront facilities.</p>
        </section>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={`btn ${selectedCategory === category ? 'btn-gold' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="card gallery-card"
              onClick={() => setActiveImage(item)}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
              />
              <div className="gallery-caption">
                <span className="gallery-tag">{item.category}</span>
                <h4>{item.title}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeImage && (
          <div className="lightbox-overlay" onClick={() => setActiveImage(null)}>
            <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
              <img src={activeImage.src} alt={activeImage.title} />
              <div className="lightbox-footer">
                <div>
                  <h4>{activeImage.title}</h4>
                  <span>{activeImage.category}</span>
                </div>
                <button className="btn btn-gold" onClick={() => setActiveImage(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
