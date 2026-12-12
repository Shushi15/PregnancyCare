
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Home from "./pages/Home";
import PregnancyTracker from "./pages/PregnancyTracker";
import BabyDevelopment from "./pages/BabyDevelopment";
import Appointments from "./pages/Appointments";
import Nutrition from "./pages/Nutrition";
import PregnancyTips from "./pages/PregnancyTips";
import Profile from "./pages/Profile";

import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Home page */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <>
                <header className="site-header">
                  <h1>PregnancyCare 💗</h1>
                  <p>Your pregnancy journey, made easier.</p>

                  <nav>
                    <Link to="/home">Home</Link>
                    <Link to="/pregnancy">Pregnancy Tracker</Link>
                    <Link to="/baby-development">Baby Development</Link>
                    <Link to="/appointments">Appointments</Link>
                    <Link to="/nutrition">Nutrition</Link>
                    <Link to="/pregnancy-tips">Pregnancy Tips</Link>
                    <Link to="/profile">My Profile 👤</Link>
                  </nav>
                </header>

                <Home />
              </>
            </ProtectedRoute>
          }
        />

        {/* Other protected pages */}
        <Route
          path="/pregnancy"
          element={
            <ProtectedRoute>
              <PregnancyTracker />
            </ProtectedRoute>
          }
        />

        <Route
          path="/baby-development"
          element={
            <ProtectedRoute>
              <BabyDevelopment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/nutrition"
          element={
            <ProtectedRoute>
              <Nutrition />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pregnancy-tips"
          element={
            <ProtectedRoute>
              <PregnancyTips />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
