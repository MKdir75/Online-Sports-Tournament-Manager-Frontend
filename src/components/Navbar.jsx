import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  const linkClasses = (path) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      location.pathname === path
        ? "bg-white text-blue-600"
        : "text-white hover:bg-blue-500 hover:text-gray-100"
    }`;

  return (
    <nav className="bg-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <h1 className="text-xl font-bold text-white">
            Sports Tournament Manager
          </h1>

          {/* Links */}
          <div className="flex space-x-4">
            <Link to="/login" className={linkClasses("/login")}>
              Login
            </Link>
            <Link to="/register" className={linkClasses("/register")}>
              Register
            </Link>
            <Link to="/teams" className={linkClasses("/teams")}>
              Teams
            </Link>
            <Link to="/matches" className={linkClasses("/matches")}>
              Matches
            </Link>
            <Link to="/scores" className={linkClasses("/scores")}>
              Scores
            </Link>
            <Link to="/leaderboard" className={linkClasses("/leaderboard")}>
              Leaderboard
            </Link>
            <Link to="/admin/analytics" className={linkClasses("/admin/analytics")}>
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
