import React, { useState, useEffect } from "react";
import Navbar from "../components/NavbarComponent";
import "../styles/Home.css";

function Home() {
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1600&auto=format&fit=crop",
      title: "Luxury Car Rentals",
      description: "Affordable premium cars for every journey and adventure.",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop",
      title: "Luxury Hotel Stays",
      description: "Comfortable rooms with premium facilities at the best prices.",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
      title: "Flight Ticket Deals",
      description: "Fly anywhere in the world with amazing discounts.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);
  const goPrev = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  const slide = slides[currentSlide];

  return (
    <>
      <Navbar />
      <div className="home-section">
        <div className="home-container">
          <div className="home-header">
            <h1 className="home-title">All In One Booking Application</h1>
            <p className="home-subtitle">Book flights, hotels, and rental cars with the best offers and premium experience.</p>
            <div className="home-btn-group">
              <button className="home-btn home-btn-warning">Explore Now</button>
              <button className="home-btn home-btn-outline">View Offers</button>
            </div>
          </div>

          <div className="home-carousel">
            <div className="carousel-slide">
              <img className="carousel-image" src={slide.image} alt={slide.title} />
              <div className="carousel-overlay">
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
              </div>
              <button className="carousel-nav carousel-prev" onClick={goPrev}>&#8249;</button>
              <button className="carousel-nav carousel-next" onClick={goNext}>&#8250;</button>
            </div>
            <div className="carousel-indicators">
              {slides.map((_, index) => (
                <button key={index} className={`carousel-dot ${index === currentSlide ? "active" : ""}`} onClick={() => goToSlide(index)} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;