import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";
import DonorRegister from "./DonorRegister";
import { useState } from "react";
import "./App.css";

function NavButtons({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();
  return (
    <nav className="nav-btn-row">
      <button className="nav-btn" onClick={() => navigate("/login")}>Login</button>
      <button className="nav-btn" onClick={() => navigate("/signup")}>Signup</button>
      {isLoggedIn && (
        <button className="nav-btn" onClick={() => navigate("/register-donor")}>Register Donor</button>
      )}
      {isLoggedIn && (
        <button className="nav-btn" onClick={() => { setIsLoggedIn(false); navigate("/login"); }}>Logout</button>
      )}
    </nav>
  );
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="app-bg">
      <h1 className="blood-title">🩸 Blood Donation Portal</h1>
      <NavButtons isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route
          path="/signup"
          element={<Signup setIsLoggedIn={setIsLoggedIn} />}
        />
        <Route
          path="/register-donor"
          element={
            isLoggedIn ? <DonorRegister /> : <Navigate to="/login" replace />
          }
        />
      </Routes>
    </div>
  );
}

export default function AppWithRouter() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
