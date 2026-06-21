import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";          // ✅ নতুন Home page import
import Login from "./pages/Login";
import Register from "./pages/Register";
import Teams from "./pages/Teams";
import Matches from "./pages/Matches";
import Scores from "./pages/Scores";
import Leaderboard from "./pages/Leaderboard";
import AdminAnalytics from "./pages/AdminAnalytics";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Home />} />   {/* ✅ এখন "/" এ Home দেখাবে */}

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/teams"
          element={
            <ProtectedRoute>
              <Teams />
            </ProtectedRoute>
          }
        />
        <Route
          path="/matches"
          element={
            <ProtectedRoute>
              <Matches />
            </ProtectedRoute>
          }
        />
        <Route
          path="/scores"
          element={
            <ProtectedRoute>
              <Scores />
            </ProtectedRoute>
          }
        />
        <Route
          path="/leaderboard"
          element={
            <ProtectedRoute>
              <Leaderboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/analytics"
          element={
            <ProtectedRoute adminOnly>
              <AdminAnalytics />
            </ProtectedRoute>
          }
        />

        {/* যদি কোনো route না মেলে */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}
