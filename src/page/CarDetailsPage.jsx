import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/NavbarComponent";
import "../styles/CarDetails.css";

function CarDetailsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const car = location.state?.car;
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = car?.images?.length > 0 ? car.images : (car?.image ? [car.image] : []);

  if (!car) {
    return (
      <>
        <Navbar />
        <div className="car-details-page">
          <div className="car-details-container">
            <div className="dashboard-warning">No car data found. Please go back.</div>
            <button className="listings-back-btn" onClick={() => navigate("/cars")}>← Back to Cars</button>
          </div>
        </div>
      </>
    );
  }

  const handleBook = () => {
    navigate("/booking/car", { state: { type: "car", item: car } });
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
      <div className="car-details-page">
        <div className="car-details-container">
          <button className="listings-back-btn" onClick={() => navigate("/cars")}>← Back to Cars</button>
          
          <div className="car-details-card">
            {images.length > 0 && (
              <div className="car-details-image-section">
                <img src={images[currentImageIndex]} alt={`${car.carName} - ${currentImageIndex + 1}`} className="car-details-image" />
                {images.length > 1 && (
                  <>
                    <button className="car-gallery-btn car-gallery-prev" onClick={prevImage}>‹</button>
                    <button className="car-gallery-btn car-gallery-next" onClick={nextImage}>›</button>
                    <div className="car-gallery-dots">
                      {images.map((_, idx) => (
                        <span key={idx} className={`car-gallery-dot ${idx === currentImageIndex ? "active" : ""}`} onClick={() => setCurrentImageIndex(idx)} />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
            
            <div className="car-details-info">
              <h1 className="car-details-title">{car.carName || "Car"}</h1>
              
              {car.addedBy && (
                <div className="added-by-section">
                  {car.addedBy.photo && (
                    <img src={car.addedBy.photo} alt={car.addedBy.name} className="added-by-photo" />
                  )}
                  <span className="added-by-name">Added by: <strong>{car.addedBy.name}</strong></span>
                </div>
              )}
              
              <div className="car-details-grid">
                <div className="car-detail-item">
                  <span className="car-detail-label">🚘 Model</span>
                  <span className="car-detail-value">{car.carModel || "N/A"}</span>
                </div>
                <div className="car-detail-item">
                  <span className="car-detail-label">🏷 Brand</span>
                  <span className="car-detail-value">{car.brand || "N/A"}</span>
                </div>
                <div className="car-detail-item">
                  <span className="car-detail-label">👥 Capacity</span>
                  <span className="car-detail-value">{car.capacity || "N/A"} seats</span>
                </div>
                <div className="car-detail-item">
                  <span className="car-detail-label">💰 Price</span>
                  <span className="car-detail-value">₹{car.pricePerDay ?? "N/A"}/day</span>
                </div>
                <div className="car-detail-item">
                  <span className="car-detail-label">⭐ Review</span>
                  <span className="car-detail-value">
                    {car.reviews && car.reviews.length > 0
                      ? (car.reviews.reduce((sum, r) => sum + (r.score || 0), 0) / car.reviews.length).toFixed(1)
                      : "N/A"}
                  </span>
                </div>
                <div className="car-detail-item">
                  <span className="car-detail-label">📌 Status</span>
                  <span className="car-detail-value car-available">✅ Available</span>
                </div>
              </div>
              
              <button className="card-btn card-btn-primary car-book-btn" onClick={handleBook}>Book Now</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CarDetailsPage;