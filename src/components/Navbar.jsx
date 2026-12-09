import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function signOut() {
    logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        Volunteer<span>Hub</span>
      </Link>

      <nav>
        <Link to="/events">Explore Events</Link>

        {user?.role === "volunteer" && (
          <Link to="/my-applications">My Applications</Link>
        )}

        {user?.role === "admin" && (
          <Link to="/admin">Admin Dashboard</Link>
        )}

        {!user ? (
          <>
            <Link to="/login">Login</Link>
            <Link className="nav-cta" to="/register">
              Join as Volunteer
            </Link>
          </>
        ) : (
          <>
            <span className="nav-user">Hi, {user.name}</span>

            <button className="link-button" onClick={signOut}>
              Logout
            </button>
          </>
        )}
      </nav>
    </header>
  );
}