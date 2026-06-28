import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/NavbarComponent";
import "../styles/HotelDetails.css";

function HotelDetailsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const hotel = location.state?.hotel;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = hotel?.images?.length > 0 ? hotel.images : [];

  if (!hotel) {
    return (
      <>
        <Navbar />
        <div className="hotel-details-page">
          <div className="hotel-details-container">
            <div className="dashboard-warning">No hotel data found. Please go back.</div>
            <button className="listings-back-btn" onClick={() => navigate("/hotels")}>← Back to Hotels</button>
          </div>
        </div>
      </>
    );
  }

  const handleBook = () => {
    navigate("/booking/hotel", { state: { type: "hotel", item: hotel } });
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      <Navbar />
      <div className="hotel-details-page">
        <div className="hotel-details-container">
          <button className="listings-back-btn" onClick={() => navigate("/hotels")}>← Back to Hotels</button>
          
          <div className="hotel-details-card">
            {images.length > 0 && (
              <div className="hotel-details-image-section">
                <img src={images[currentImageIndex]} alt={`${hotel.hotelName} - ${currentImageIndex + 1}`} className="hotel-details-image" />
                {images.length > 1 && (
                  <>
                    <button className="hotel-gallery-btn hotel-gallery-prev" onClick={prevImage}>‹</button>
                    <button className="hotel-gallery-btn hotel-gallery-next" onClick={nextImage}>›</button>
                    <div className="hotel-gallery-dots">
                      {images.map((_, idx) => (
                        <span key={idx} className={`hotel-gallery-dot ${idx === currentImageIndex ? "active" : ""}`} onClick={() => setCurrentImageIndex(idx)} />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
            
            <div className="hotel-details-info">
              <h1 className="hotel-details-title">{hotel.hotelName || "Hotel"}</h1>
              
              {hotel.addedBy && (
                <div className="added-by-section">
                  {hotel.addedBy.photo && (
                    <img src={hotel.addedBy.photo} alt={hotel.addedBy.name} className="added-by-photo" />
                  )}
                  <span className="added-by-name">Added by: <strong>{hotel.addedBy.name}</strong></span>
                </div>
              )}
              
              <div className="hotel-details-grid">
                <div className="hotel-detail-item">
                  <span className="hotel-detail-label">📍 Location</span>
                  <span className="hotel-detail-value">{hotel.location || "N/A"}</span>
                </div>
                <div className="hotel-detail-item">
                  <span className="hotel-detail-label">🛏 Available Rooms</span>
                  <span className="hotel-detail-value">{hotel.availableRooms ?? "N/A"}</span>
                </div>
                <div className="hotel-detail-item">
                  <span className="hotel-detail-label">💰 Room Price</span>
                  <span className="hotel-detail-value">₹{hotel.roomPrice ?? "N/A"}</span>
                </div>
                <div className="hotel-detail-item">
                  <span className="hotel-detail-label">⭐ Rating</span>
                  <span className="hotel-detail-value">
                    {hotel.reviews && hotel.reviews.length > 0
                      ? (hotel.reviews.reduce((sum, r) => sum + (r.score || 0), 0) / hotel.reviews.length).toFixed(1)
                      : "N/A"}
                  </span>
                </div>
                <div className="hotel-detail-item">
                  <span className="hotel-detail-label">📌 Status</span>
                  <span className="hotel-detail-value hotel-available">
                    {(hotel.availableRooms ?? 0) > 0 ? "✅ Available" : "❌ Not Available"}
                  </span>
                </div>
              </div>
              
              <button className="card-btn card-btn-primary hotel-book-btn" onClick={handleBook}>Book Now</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default HotelDetailsPage;