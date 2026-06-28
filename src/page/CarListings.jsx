import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/NavbarComponent";
import "../styles/Listings.css";

function CarListings() {
  const navigate = useNavigate();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) { navigate("/login"); return; }
    loadCars();
  }, []);

  const loadCars = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:8080/cars/getAll");
      const data = await res.json();
      setCars(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Failed to load cars");
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (car) => {
    navigate(`/car-details/${car.id}`, { state: { car } });
  };

  return (
    <>
      <Navbar />
      <div className="listings-page">
        <div className="listings-container">
          <div className="listings-header">
            <button className="listings-back-btn" onClick={() => navigate("/dashboard")}>← Back to Dashboard</button>
            <h1>🚗 Car Listings</h1>
          </div>

          {error && <div className="dashboard-error">{error}</div>}

          {loading && (
            <div className="loading-state">
              <div className="spinner" />
              <p>Loading cars...</p>
            </div>
          )}

          {!loading && (
            <div className="card-grid">
              {cars.filter(c => c.available).length > 0 ? (
                cars.filter(c => c.available).map((car) => (
                  <div className="dashboard-card" key={car.id} onClick={() => handleViewDetails(car)} style={{ cursor: "pointer" }}>
                    {car.images && car.images.length > 0 && (
                      <img src={car.images[0]} alt={car.carName} style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "8px", marginBottom: "0.75rem" }} />
                    )}
                    {(!car.images || car.images.length === 0) && car.image && (
                      <img src={car.image} alt={car.carName} style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "8px", marginBottom: "0.75rem" }} />
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <h3 style={{ margin: 0 }}>{car.carName || "Car"}</h3>
                      <span style={{ fontWeight: 600, color: "#1a73e8", whiteSpace: "nowrap" }}>₹{car.pricePerDay ?? "N/A"}/day</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="dashboard-warning">No Cars Available Right Now</div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default CarListings;