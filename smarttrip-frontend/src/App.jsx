// import { useState } from "react";
// import AddUser from "./components/AddUser";
// import AddTrip from "./components/AddTrip";
// import TripList from "./components/TripList";
// import "./App.css";

// function App() {
//   const [message, setMessage] = useState("");
//   const [messageType, setMessageType] = useState("");

//   // Function to show a message temporarily
//   const showMessage = (text, type) => {
//     setMessage(text);
//     setMessageType(type);
//     setTimeout(() => {
//       setMessage("");
//       setMessageType("");
//     }, 3000); // disappears after 3 seconds
//   };

//   return (
//     <div className="app-container">
//       <h1>🌍 SmartTrip Planner</h1>

//       {/* Notification Message */}
//       {message && (
//         <div className={`message ${messageType}`}>
//           {message}
//         </div>
//       )}

//       {/* Add User */}
//       <div className="form-section green">
//         <h2>Add User</h2>
//         <AddUser showMessage={showMessage} />
//       </div>

//       {/* Add Trip */}
//       <div className="form-section blue">
//         <h2>Add Trip</h2>
//         <AddTrip showMessage={showMessage} />
//       </div>

//       {/* Trip List */}
//       <div className="form-section purple">
//         <h2>View Trips</h2>
//         <TripList showMessage={showMessage} />
//       </div>
//     </div>
//   );
// }

// export default App;


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import AddTripPage from "./pages/AddTripPage";
import TripsPage from "./pages/TripsPage";
import SummaryPage from "./pages/SummaryPage";
import UsersPage from "./pages/UsersPage";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <Router>
      <Navbar />
      {message && <div className={`message ${messageType}`}>{message}</div>}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register showMessage={showMessage} />} />
        <Route path="/addtrip" element={<AddTripPage showMessage={showMessage} />} />
        <Route path="/trips" element={<TripsPage showMessage={showMessage} />} />
        <Route path="/summary" element={<SummaryPage showMessage={showMessage} />} />
        <Route path="/users" element={<UsersPage showMessage={showMessage} />} />
      </Routes>
    </Router>
  );
}

export default App;

