// src/routes/AppRoutes.jsx
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import AddEvent from "../pages/AddEvent";
import Events from "../pages/Events";
import ProtectedRoute from "../ProtectedRoute";

export default function AppRoutes({
  isLoggedIn,
  setIsLoggedIn,
  events,
  setEvents,
}) {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/" element={<Home />} />

      {/* Login Page */}
      <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

      {/* Dashboard (Protected) */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Dashboard events={events} />
          </ProtectedRoute>
        }
      />

      {/* Add Event Page (Protected) */}
      <Route
        path="/add"
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <AddEvent events={events} setEvents={setEvents} />
          </ProtectedRoute>
        }
      />

      {/* Events Page (Protected) */}
      <Route
        path="/events"
        element={
          <ProtectedRoute isLoggedIn={isLoggedIn}>
            <Events events={events} setEvents={setEvents} />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}