// import { useState } from "react";
// import axios from "axios";
// import API_BASE_URL from "../api";

// function AddTrip({ showMessage }) {
//   const [trip, setTrip] = useState({
//     userId: "",
//     source: "",
//     destination: "",
//     startDate: "",
//     endDate: "",
//     budget: "",
//   });

//   const handleChange = (e) => {
//     setTrip({ ...trip, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${API_BASE_URL}/users/${trip.userId}/trips`, {
//         source: trip.source,
//         destination: trip.destination,
//         startDate: trip.startDate,
//         endDate: trip.endDate,
//         budget: trip.budget,
//       });
//       showMessage("✅ Trip added successfully!", "success");
//       setTrip({
//         userId: "",
//         source: "",
//         destination: "",
//         startDate: "",
//         endDate: "",
//         budget: "",
//       });
//     } catch (error) {
//       showMessage("❌ Failed to add trip", "error");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         type="number"
//         name="userId"
//         placeholder="User ID"
//         value={trip.userId}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="text"
//         name="source"
//         placeholder="Source"
//         value={trip.source}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="text"
//         name="destination"
//         placeholder="Destination"
//         value={trip.destination}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="date"
//         name="startDate"
//         value={trip.startDate}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="date"
//         name="endDate"
//         value={trip.endDate}
//         onChange={handleChange}
//         required
//       />
//       <input
//         type="number"
//         name="budget"
//         placeholder="Budget"
//         value={trip.budget}
//         onChange={handleChange}
//         required
//       />
//       <button type="submit">Add Trip</button>
//     </form>
//   );
// }

// export default AddTrip;


import { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../api";

function AddTrip({ showMessage }) {
  const [trip, setTrip] = useState({
    userId: "",
    source: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
  });

  const handleChange = (e) => setTrip({ ...trip, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/users/${trip.userId}/trips`, trip);
      showMessage("✅ Trip added successfully!", "success");
      setTrip({ userId: "", source: "", destination: "", startDate: "", endDate: "", budget: "" });
    } catch {
      showMessage("❌ Failed to add trip", "error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-card">
      <input type="number" name="userId" placeholder="User ID" value={trip.userId} onChange={handleChange} required />
      <input type="text" name="source" placeholder="Source" value={trip.source} onChange={handleChange} required />
      <input type="text" name="destination" placeholder="Destination" value={trip.destination} onChange={handleChange} required />
      <input type="date" name="startDate" value={trip.startDate} onChange={handleChange} required />
      <input type="date" name="endDate" value={trip.endDate} onChange={handleChange} required />
      <input type="number" name="budget" placeholder="Budget" value={trip.budget} onChange={handleChange} required />
      <button type="submit">Add Trip</button>
    </form>
  );
}

export default AddTrip;
