import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <h1>🌍 SmartTrip Planner</h1>
      <p>Your personalized trip planning assistant</p>
      {/* <nav>
        <Link to="/register">Register User</Link>
        <Link to="/addtrip">Add Trip</Link>
        <Link to="/trips">View Trips</Link>
        <Link to="/summary">Trip Summary</Link>
      </nav> */}
    </div>
  );
}
