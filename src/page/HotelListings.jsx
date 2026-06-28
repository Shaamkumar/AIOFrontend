import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavbarComponent";
import "../styles/Listings.css";

function HotelListings() {
  const navigate = useNavigate();
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) { navigate("/login"); return; }
    loadHotels();
  }, []);

  const loadHotels = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:8080/hotels/getAll");
      const data = await res.json();
      setHotels(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Failed to load hotels");
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (hotel) => {
    navigate(`/hotel-details/${hotel.id}`, { state: { hotel } });
  };

  return (
    <>
      <Navbar />
      <div className="listings-page">
        <div className="listings-container">
          <div className="listings-header">
            <button className="listings-back-btn" onClick={() => navigate("/dashboard")}>← Back to Dashboard</button>
            <h1>🏨 Hotel Listings</h1>
          </div>

          {error && <div className="dashboard-error">{error}</div>}

          {loading && (
            <div className="loading-state">
              <div className="spinner" />
              <p>Loading hotels...</p>
            </div>
          )}

          {!loading && (
            <div className="card-grid">
              {hotels.filter(h => h.availableRooms > 0).length > 0 ? (
                hotels.filter(h => h.availableRooms > 0).map((hotel) => (
                  <div className="dashboard-card" key={hotel.id} onClick={() => handleViewDetails(hotel)} style={{ cursor: "pointer" }}>
                    {hotel.images && hotel.images.length > 0 && (
                      <img src={hotel.images[0]} alt={hotel.hotelName} style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "8px", marginBottom: "0.75rem" }} />
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <h3 style={{ margin: 0 }}>{hotel.hotelName || "Hotel"}</h3>
                      <span style={{ fontWeight: 600, color: "#1a73e8", whiteSpace: "nowrap" }}>₹{hotel.roomPrice ?? "N/A"}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="dashboard-warning">No Hotels Available Right Now</div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default HotelListings;