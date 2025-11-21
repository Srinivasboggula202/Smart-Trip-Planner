// import { useState, useEffect } from "react";
// import axios from "axios";
// import API_BASE_URL from "../api";

// function TripList({ showMessage }) {
//   const [userId, setUserId] = useState("");
//   const [trips, setTrips] = useState([]);

//   const fetchTrips = async () => {
//     if (!userId) return;
//     try {
//       const res = await axios.get(`${API_BASE_URL}/users/${userId}/trips`);
//       setTrips(res.data);
//     } catch (error) {
//       showMessage("❌ Failed to fetch trips", "error");
//     }
//   };

//   return (
//     <div>
//       <input
//         type="number"
//         placeholder="Enter User ID"
//         value={userId}
//         onChange={(e) => setUserId(e.target.value)}
//       />
//       <button onClick={fetchTrips}>Get Trips</button>

//       <ul>
//         {trips.map((trip) => (
//           <li key={trip.id}>
//             <strong>{trip.source}</strong> → {trip.destination} | 💰 {trip.budget} | 📅 {trip.startDate} - {trip.endDate}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default TripList;


import { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../api";

function TripList({ showMessage }) {
  const [userId, setUserId] = useState("");
  const [trips, setTrips] = useState([]);

  const fetchTrips = async () => {
    if (!userId) return;
    try {
      const res = await axios.get(`${API_BASE_URL}/users/${userId}/trips`);
      setTrips(res.data);
    } catch {
      showMessage("❌ Failed to fetch trips", "error");
    }
  };

  return (
    <div className="form-card">
      <input type="number" placeholder="Enter User ID" value={userId} onChange={(e) => setUserId(e.target.value)} />
      <button onClick={fetchTrips}>Get Trips</button>
      <ul>
        {trips.map((trip) => (
          <li key={trip.id}>
            <strong>{trip.source}</strong> → {trip.destination} | 💰 {trip.budget} | 📅 {trip.startDate} - {trip.endDate}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TripList;
