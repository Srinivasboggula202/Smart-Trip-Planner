import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../api";

function TripSummary({ showMessage }) {
  const [summary, setSummary] = useState({ totalTrips: 0, avgBudget: 0, topDestination: "" });

  const fetchSummary = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/trips/summary`);
      setSummary(res.data);
    } catch {
      showMessage("❌ Failed to load summary", "error");
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <div className="summary-card">
      <h3>📊 Trip Summary</h3>
      <p><strong>Total Trips:</strong> {summary.totalTrips}</p>
      <p><strong>Average Budget:</strong> 💰 {summary.avgBudget}</p>
      <p><strong>Top Destination:</strong> 🏙️ {summary.topDestination}</p>
    </div>
  );
}

export default TripSummary;
