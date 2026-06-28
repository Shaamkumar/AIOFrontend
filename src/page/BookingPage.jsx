import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Booking.css";

function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const item = location.state?.item;
  const type = location.state?.type;

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    fromDate: "",
    toDate: "",
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [bookingError, setBookingError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const from = new Date(formData.fromDate);
  const to = new Date(formData.toDate);
  const diffTime = to - from;
  const diffDays = diffTime > 0 ? Math.ceil(diffTime / (1000 * 60 * 60 * 24)) : 0;

  const pricePerUnit = type === "car" ? (item?.pricePerDay || 0) : (item?.roomPrice || 0);
  const totalPrice = diffDays > 0 ? diffDays * pricePerUnit : pricePerUnit;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBookingError("");

    if (type === "car" && diffDays <= 0) {
      setBookingError("Please select valid dates (check-out after check-in)");
      return;
    }

    try {
      if (type === "car") {
        const updateRes = await fetch(`http://localhost:8080/cars/${item.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...item, available: false }),
        });
        if (!updateRes.ok) {
          setBookingError("Failed to process booking. Try again.");
          return;
        }
      }
      // Save notification
      const userJson = localStorage.getItem("user");
      const user = userJson ? JSON.parse(userJson) : null;
      const bookingName = type === "car" ? item.carName : item.hotelName;
      const notif = {
        id: Date.now(),
        message: `✅ Booking confirmed for ${bookingName}`,
        total: totalPrice.toFixed(2),
        date: new Date().toLocaleString(),
      };
      const existing = JSON.parse(localStorage.getItem("notifications") || "[]");
      const updated = [notif, ...existing].slice(0, 20);
      localStorage.setItem("notifications", JSON.stringify(updated));
      setSubmitted(true);
    } catch (err) {
      setBookingError("Failed to connect to server.");
    }
  };

  if (!item) {
    return (
      <div className="booking-page">
        <div className="booking-container">
          <div className="booking-card">
            <div className="booking-body" style={{ textAlign: "center", padding: "3rem" }}>
              <h3>No item selected</h3>
              <button className="booking-back" onClick={() => navigate("/dashboard")}>Go to Dashboard</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="booking-page">
        <div className="booking-container">
          <div className="booking-card">
            <div className="booking-body">
              <div className="booking-success">
                <div style={{ fontSize: "4rem", marginBottom: "0.5rem" }}>✅</div>
                <h3>Booking Confirmed!</h3>
                <p>Your {type === "car" ? "car" : "hotel"} has been booked successfully.{type === "car" && " The car is now marked as unavailable."}</p>
                <div className="booking-summary" style={{ textAlign: "left" }}>
                  <h4>Booking Summary</h4>
                  <div className="summary-row"><span>Item</span><span>{type === "car" ? item.carName : item.hotelName}</span></div>
                  {diffDays > 0 && <div className="summary-row"><span>Duration</span><span>{diffDays} day(s)</span></div>}
                  <div className="summary-row"><span>Name</span><span>{formData.fullName}</span></div>
                  <div className="summary-row"><span>Email</span><span>{formData.email}</span></div>
                  <div className="summary-row total"><span>Total Paid</span><span>₹{totalPrice.toFixed(2)}</span></div>
                </div>
                <button className="booking-success-btn" onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <div className="booking-card">
          <div className="booking-header">
            <h2>{type === "car" ? "🚗 Book a Car" : "🏨 Book a Hotel"}</h2>
            <p>{type === "car" ? item.carName : item.hotelName}</p>
          </div>

          <div className="booking-body">
            <div className="booking-summary">
              <h4>Booking Summary</h4>
              <div className="summary-row">
                <span>{type === "car" ? "Car" : "Hotel"}</span>
                <span><strong>{type === "car" ? item.carName : item.hotelName}</strong></span>
              </div>
              {type === "car" && (
                <>
                  <div className="summary-row"><span>Model</span><span>{item.carModel || "N/A"}</span></div>
                  <div className="summary-row"><span>Brand</span><span>{item.brand || "N/A"}</span></div>
                  <div className="summary-row"><span>Capacity</span><span>{item.capacity || "N/A"} seats</span></div>
                </>
              )}
              {type === "hotel" && (
                <div className="summary-row"><span>Location</span><span>{item.location || "N/A"}</span></div>
              )}
              <div className="summary-row"><span>Price per {type === "car" ? "day" : "night"}</span><span>₹{pricePerUnit}</span></div>
              {diffDays > 0 && (
                <div className="summary-row"><span>Duration</span><span>{diffDays} day(s)</span></div>
              )}
              <div className="summary-row total"><span>Total</span><span>₹{totalPrice.toFixed(2)}</span></div>
            </div>

            {bookingError && <div style={{ background: "#fce4e4", color: "#cc0000", padding: "0.75rem 1rem", borderRadius: "8px", marginBottom: "1rem", fontSize: "0.9rem" }}>{bookingError}</div>}

            <form className="booking-form" onSubmit={handleSubmit}>
              <h4 style={{ marginBottom: "1rem", color: "#1a1a2e" }}>Personal Details</h4>
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="John Doe" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 9876543210" />
                </div>
              </div>

              <h4 style={{ margin: "1.5rem 0 1rem", color: "#1a1a2e" }}>Booking Dates</h4>
              <div className="form-row">
                <div className="form-group">
                  <label>Check-in Date</label>
                  <input type="date" name="fromDate" value={formData.fromDate} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label>Check-out Date</label>
                  <input type="date" name="toDate" value={formData.toDate} onChange={handleChange} required />
                </div>
              </div>

              <h4 style={{ margin: "1.5rem 0 1rem", color: "#1a1a2e" }}>💳 Payment Details</h4>
              <div className="form-group">
                <label>Card Number</label>
                <input type="text" name="cardNumber" value={formData.cardNumber} onChange={handleChange} required placeholder="1234 5678 9012 3456" maxLength="19" />
              </div>
              <div className="form-group">
                <label>Cardholder Name</label>
                <input type="text" name="cardName" value={formData.cardName} onChange={handleChange} required placeholder="John Doe" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input type="text" name="expiry" value={formData.expiry} onChange={handleChange} required placeholder="MM/YY" maxLength="5" />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input type="text" name="cvv" value={formData.cvv} onChange={handleChange} required placeholder="123" maxLength="4" />
                </div>
              </div>

              <button type="submit" className="booking-btn">Pay ₹{totalPrice.toFixed(2)} & Confirm Booking</button>
            </form>

            <button className="booking-back" onClick={() => navigate("/dashboard")}>← Cancel and go back</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingPage;