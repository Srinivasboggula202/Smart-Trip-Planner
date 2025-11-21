import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">🌍 SmartTrip</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
        <Link to="/addtrip">Add Trip</Link>
        <Link to="/trips">View Trips</Link>
        <Link to="/summary">Summary</Link>
        <Link to="/users">Users</Link>
      </div>
    </nav>
  );
}
