import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [activeTab, setActiveTab] = useState("hotels");
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const savedAdmin = localStorage.getItem("admin");
    if (!savedAdmin) {
      navigate("/admin/login");
      return;
    }
    setAdmin(JSON.parse(savedAdmin));
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");
      const adminName = JSON.parse(localStorage.getItem("admin"))?.name || "";
      const [hotelRes, carRes] = await Promise.all([
        fetch(`http://localhost:8080/hotels/admin/${encodeURIComponent(adminName)}`),
        fetch(`http://localhost:8080/cars/admin/${encodeURIComponent(adminName)}`),
      ]);
      const hotelData = await hotelRes.json();
      const carData = await carRes.json();
      setHotels(Array.isArray(hotelData) ? hotelData : []);
      setCars(Array.isArray(carData) ? carData : []);
    } catch (err) {
      setError("Failed to load data from server");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin/login");
  };

  const openAddModal = (type) => {
    setModalType(type);
    setEditingItem(null);
    setFormData(type === "car" ? { available: true } : {});
    setShowModal(true);
  };

  const openEditModal = (type, item) => {
    setModalType(type);
    setEditingItem(item);
    setFormData({ ...item });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({});
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageUrlChange = (index, value) => {
    setFormData((prev) => {
      const images = [...(prev.images || [])];
      images[index] = value;
      return { ...prev, images };
    });
  };

  const addImageUrl = () => {
    setFormData((prev) => ({
      ...prev,
      images: [...(prev.images || []), ""],
    }));
  };

  const removeImageUrl = (index) => {
    setFormData((prev) => {
      const images = [...(prev.images || [])];
      images.splice(index, 1);
      return { ...prev, images };
    });
  };

  const handleSaveHotel = async () => {
    try {
      const isUpdate = !!editingItem;
      const url = isUpdate ? `http://localhost:8080/hotels/Update/${editingItem.id}` : "http://localhost:8080/hotels/add";
      const payload = { ...formData, addedBy: { id: admin?.id, name: admin?.name, photo: admin?.photo } };
      const response = await fetch(url, {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) { handleCloseModal(); loadData(); }
      else alert("Failed to save hotel");
    } catch (err) { alert("Error: " + err.message); }
  };

  const handleDeleteHotel = async (id) => {
    if (!window.confirm("Delete this hotel?")) return;
    try {
      const response = await fetch(`http://localhost:8080/hotels/admin/${encodeURIComponent(admin?.name || "")}/${id}`, { method: "DELETE" });
      if (response.ok) loadData();
      else {
        const data = await response.json();
        alert(data.message || "Failed to delete hotel");
      }
    } catch (err) { alert("Error: " + err.message); }
  };

  const handleSaveCar = async () => {
    try {
      const isUpdate = !!editingItem;
      const url = isUpdate ? `http://localhost:8080/cars/${editingItem.id}` : "http://localhost:8080/cars/add";
      const payload = { ...formData, addedBy: { id: admin?.id, name: admin?.name, photo: admin?.photo } };
      const response = await fetch(url, {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.ok) { handleCloseModal(); loadData(); }
      else alert("Failed to save car");
    } catch (err) { alert("Error: " + err.message); }
  };

  const handleDeleteCar = async (id) => {
    if (!window.confirm("Delete this car?")) return;
    try {
      const response = await fetch(`http://localhost:8080/cars/admin/${encodeURIComponent(admin?.name || "")}/${id}`, { method: "DELETE" });
      if (response.ok) loadData();
      else {
        const data = await response.json();
        alert(data.message || "Failed to delete car");
      }
    } catch (err) { alert("Error: " + err.message); }
  };

  const handleModalSave = () => {
    if (modalType === "hotel") handleSaveHotel();
    else handleSaveCar();
  };

  const renderHotelForm = () => (
    <>
      <div className="form-group">
        <label>Hotel Name</label>
        <input type="text" name="hotelName" value={formData.hotelName || ""} onChange={handleFormChange} required />
      </div>
      <div className="form-group">
        <label>Location</label>
        <input type="text" name="location" value={formData.location || ""} onChange={handleFormChange} required />
      </div>
      <div className="form-group">
        <label>Available Rooms</label>
        <input type="number" name="availableRooms" value={formData.availableRooms ?? ""} onChange={handleFormChange} required />
      </div>
      <div className="form-group">
        <label>Room Price (₹)</label>
        <input type="number" step="0.01" name="roomPrice" value={formData.roomPrice ?? ""} onChange={handleFormChange} required />
      </div>
      <div className="form-group">
        <label>Image URLs</label>
        {(formData.images && formData.images.length > 0 ? formData.images : [""]).map((url, idx) => (
          <div key={idx} style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem", alignItems: "center" }}>
            <input
              type="text"
              value={url}
              onChange={(e) => handleImageUrlChange(idx, e.target.value)}
              placeholder="Enter image URL"
              style={{ flex: 1 }}
            />
            <button type="button" onClick={() => removeImageUrl(idx)} style={{ background: "#e53e3e", color: "#fff", border: "none", borderRadius: "4px", padding: "0.3rem 0.6rem", cursor: "pointer" }}>✕</button>
          </div>
        ))}
        <button type="button" onClick={addImageUrl} className="admin-add-btn" style={{ fontSize: "0.85rem", padding: "0.4rem 0.8rem" }}>+ Add Another Image</button>
      </div>
    </>
  );

  const renderCarForm = () => (
    <>
      <div className="form-group">
        <label>Car Name</label>
        <input type="text" name="carName" value={formData.carName || ""} onChange={handleFormChange} required />
      </div>
      <div className="form-group">
        <label>Car Model</label>
        <input type="text" name="carModel" value={formData.carModel || ""} onChange={handleFormChange} />
      </div>
      <div className="form-group">
        <label>Brand</label>
        <input type="text" name="brand" value={formData.brand || ""} onChange={handleFormChange} />
      </div>
      <div className="form-group">
        <label>Price Per Day (₹)</label>
        <input type="number" step="0.01" name="pricePerDay" value={formData.pricePerDay ?? ""} onChange={handleFormChange} required />
      </div>
      <div className="form-group">
        <label>Capacity (Seats)</label>
        <input type="number" name="capacity" value={formData.capacity ?? ""} onChange={handleFormChange} />
      </div>
      <div className="form-group">
        <label>Image URLs</label>
        {(formData.images && formData.images.length > 0 ? formData.images : [formData.image || ""]).map((url, idx) => (
          <div key={idx} style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem", alignItems: "center" }}>
            <input
              type="text"
              value={url}
              onChange={(e) => handleImageUrlChange(idx, e.target.value)}
              placeholder="Enter image URL"
              style={{ flex: 1 }}
            />
            <button type="button" onClick={() => removeImageUrl(idx)} style={{ background: "#e53e3e", color: "#fff", border: "none", borderRadius: "4px", padding: "0.3rem 0.6rem", cursor: "pointer" }}>✕</button>
          </div>
        ))}
        <button type="button" onClick={addImageUrl} className="admin-add-btn" style={{ fontSize: "0.85rem", padding: "0.4rem 0.8rem" }}>+ Add Another Image</button>
      </div>
      {(!formData.images || formData.images.length === 0) && (
        <div className="form-group">
          <label>Image URL (fallback)</label>
          <input type="text" name="image" value={formData.image || ""} onChange={handleFormChange} placeholder="Single image URL" />
        </div>
      )}
      <div className="form-group">
        <div className="checkbox-group">
          <input type="checkbox" id="available" name="available" checked={formData.available ?? false} onChange={handleFormChange} />
          <label htmlFor="available">Available for booking</label>
        </div>
      </div>
    </>
  );

  if (!admin) {
    return <div className="admin-loading" style={{ paddingTop: "3rem" }}><div className="admin-spinner" /></div>;
  }

  return (
    <div className="admin-dashboard-page">
      <div className="admin-navbar">
        <div className="admin-navbar-left">
          <h4>🔧 Admin Dashboard</h4>
          <small>Welcome, {admin.name} ({admin.mail})</small>
        </div>
        <div className="admin-navbar-actions">
          <button className="admin-nav-btn admin-nav-btn-outline" onClick={() => navigate("/")}>Home</button>
          <button className="admin-nav-btn admin-nav-btn-danger" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="admin-container">
        {error && <div className="admin-error">{error}</div>}

        {loading ? (
          <div className="admin-loading"><div className="admin-spinner" /><p>Loading data...</p></div>
        ) : (
          <>
            <div className="admin-tabs-card">
              <div className="admin-tabs">
                <button className={`admin-tab ${activeTab === "hotels" ? "active" : ""}`} onClick={() => setActiveTab("hotels")}>🏨 Hotels ({hotels.length})</button>
                <button className={`admin-tab ${activeTab === "cars" ? "active" : ""}`} onClick={() => setActiveTab("cars")}>🚗 Cars ({cars.length})</button>
              </div>
            </div>

            {activeTab === "hotels" && (
              <div className="admin-content-card">
                <div className="admin-content-header">
                  <h4>My Hotels</h4>
                  <button className="admin-add-btn" onClick={() => openAddModal("hotel")}>+ Add Hotel</button>
                </div>
                {hotels.length > 0 ? (
                  <div className="admin-table-wrapper">
                    <table className="admin-table">
                      <thead><tr><th>ID</th><th>Name</th><th>Location</th><th>Rooms</th><th>Price (₹)</th><th>Actions</th></tr></thead>
                      <tbody>
                        {hotels.map((h) => (
                          <tr key={h.id}>
                            <td>{h.id}</td><td>{h.hotelName || "N/A"}</td><td>{h.location || "N/A"}</td>
                            <td>{h.availableRooms ?? "N/A"}</td><td>₹{h.roomPrice ?? "N/A"}</td>
                            <td>
                              <button className="action-btn action-btn-edit" onClick={() => openEditModal("hotel", h)}>✏ Edit</button>
                              <button className="action-btn action-btn-delete" onClick={() => handleDeleteHotel(h.id)}>🗑 Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : <div className="admin-info">No hotels found.</div>}
              </div>
            )}

            {activeTab === "cars" && (
              <div className="admin-content-card">
                <div className="admin-content-header">
                  <h4>My Cars</h4>
                  <button className="admin-add-btn" onClick={() => openAddModal("car")}>+ Add Car</button>
                </div>
                {cars.length > 0 ? (
                  <div className="admin-table-wrapper">
                    <table className="admin-table">
                      <thead><tr><th>ID</th><th>Name</th><th>Model</th><th>Brand</th><th>Price/Day</th><th>Capacity</th><th>Reviews</th><th>Avail</th><th>Actions</th></tr></thead>
                      <tbody>
                        {cars.map((c) => (
                          <tr key={c.id}>
                            <td>{c.id}</td><td>{c.carName || "N/A"}</td><td>{c.carModel || "N/A"}</td>
                            <td>{c.brand || "N/A"}</td><td>₹{c.pricePerDay ?? "N/A"}</td>
                            <td>{c.capacity ?? "N/A"}</td>
                            <td>{c.reviews && c.reviews.length > 0 ? (c.reviews.reduce((sum, r) => sum + (r.score || 0), 0) / c.reviews.length).toFixed(1) : "N/A"}</td>
                            <td>{c.available ? <span className="badge-available">Yes</span> : <span className="badge-unavailable">No</span>}</td>
                            <td>
                              <button className="action-btn action-btn-edit" onClick={() => openEditModal("car", c)}>✏ Edit</button>
                              <button className="action-btn action-btn-delete" onClick={() => handleDeleteCar(c.id)}>🗑 Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : <div className="admin-info">No cars found.</div>}
              </div>
            )}
          </>
        )}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h5>{editingItem ? `✏ Edit ${modalType === "hotel" ? "Hotel" : "Car"}` : `➕ Add ${modalType === "hotel" ? "Hotel" : "Car"}`}</h5>
              <button className="modal-close" onClick={handleCloseModal}>&times;</button>
            </div>
            <div className="modal-body">
              <div className="modal-form">{modalType === "hotel" ? renderHotelForm() : renderCarForm()}</div>
            </div>
            <div className="modal-footer">
              <button className="modal-btn modal-btn-cancel" onClick={handleCloseModal}>Cancel</button>
              <button className="modal-btn modal-btn-save" onClick={handleModalSave}>{editingItem ? "Update" : "Save"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;