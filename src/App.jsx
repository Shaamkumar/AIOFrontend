import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./page/Login";
import Register from "./page/Register";
import Dashboard from "./page/Dashboard";
import Home from "./page/Home";
import AdminLogin from "./page/AdminLogin";
import AdminDashboard from "./page/AdminDashboard";
import AdminRegister from "./page/AdminRegister";
import BookingPage from "./page/BookingPage";
import CarListings from "./page/CarListings";
import CarDetailsPage from "./page/CarDetailsPage";
import HotelDetailsPage from "./page/HotelDetailsPage";
import HotelListings from "./page/HotelListings";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cars" element={<CarListings />} />
        <Route path="/car-details/:id" element={<CarDetailsPage />} />
        <Route path="/hotels" element={<HotelListings />} />
        <Route path="/hotel-details/:id" element={<HotelDetailsPage />} />
        <Route path="/booking/:type" element={<BookingPage />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;