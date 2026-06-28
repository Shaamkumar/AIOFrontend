import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavbarComponent";
import bgImage from "../assets/bg.png";
import "../styles/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
      return;
    }
    loadData();
    loadNotifications();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [hotelRes, carRes] = await Promise.all([
        fetch("http://localhost:8080/hotels/getAll"),
        fetch("http://localhost:8080/cars/getAll"),
      ]);
      const hotelData = await hotelRes.json();
      const carData = await carRes.json();
      setHotels(Array.isArray(hotelData) ? hotelData : []);
      setCars(Array.isArray(carData) ? carData : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load data from server");
    } finally {
      setLoading(false);
    }
  };

  const availableCars = cars.filter((c) => c.available);
  const availableHotels = hotels.filter((h) => h.availableRooms > 0);

  const loadNotifications = () => {
    const stored = JSON.parse(localStorage.getItem("notifications") || "[]");
    setNotifications(stored);
  };

  return (
    <>
      <Navbar />
      <div className="dashboard-page">
        <div className="dashboard-container">
          <div className="dashboard-hero">
            <div className="dashboard-hero-content">
              <div className="dashboard-hero-text">
                <span className="dashboard-badge">Premium Booking Platform</span>
                <h1>Welcome Back 👋</h1>
                <p>Manage your travel plans, hotels, and car rentals in one place.</p>
              </div>
              <div className="dashboard-hero-image">
                <img src={bgImage} alt="travel" />
              </div>
            </div>
          </div>

          {error && <div className="dashboard-error">{error}</div>}

          {loading && (
            <div className="loading-state">
              <div className="spinner" />
              <p>Loading data...</p>
            </div>
          )}

          {!loading && (
            <div className="dashboard-info">
              Hotels Found: <strong>{hotels.length}</strong> | Cars Found: <strong>{cars.length}</strong>
            </div>
          )}

          {/* TWO NAVIGATION CARDS */}
          <div className="booking-cards-row">
            {/* Car Booking Card */}
            <div className="booking-action-card car-card">
              <div className="booking-action-icon">🚗</div>
              <h3>Car Booking</h3>
              <p>Rent premium cars at affordable prices. Choose from a wide range of vehicles.</p>
              <div className="booking-action-stats">
                <span>Available: <strong>{availableCars.length}</strong> / {cars.length}</span>
              </div>
              <button className="booking-action-btn" onClick={() => navigate("/cars")}>
                Browse Cars →
              </button>
            </div>

            {/* Hotel Booking Card */}
            <div className="booking-action-card hotel-card">
              <div className="booking-action-icon">🏨</div>
              <h3>Hotel Booking</h3>
              <p>Book luxury hotel rooms with premium facilities at the best prices.</p>
              <div className="booking-action-stats">
                <span>Available: <strong>{availableHotels.length}</strong> / {hotels.length}</span>
              </div>
              <button className="booking-action-btn" onClick={() => navigate("/hotels")}>
                Browse Hotels →
              </button>
            </div>
          </div>

          {notifications.length > 0 && (
            <div className="notifications-section" style={{ marginTop: "2rem" }}>
              <h3 style={{ marginBottom: "1rem" }}>🔔 Recent Bookings</h3>
              <div className="notifications-list">
                {notifications.map((notif) => (
                  <div key={notif.id} className="notification-card" style={{ background: "#fff", padding: "1rem 1.25rem", borderRadius: "8px", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", marginBottom: "0.75rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{notif.message}</div>
                      <div style={{ fontSize: "0.85rem", color: "#666", marginTop: "0.2rem" }}>{notif.date}</div>
                    </div>
                    <div style={{ fontWeight: 700, color: "#1a73e8", whiteSpace: "nowrap" }}>₹{notif.total}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Dashboard;