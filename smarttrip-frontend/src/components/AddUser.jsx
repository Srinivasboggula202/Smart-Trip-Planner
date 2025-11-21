// import { useState } from "react";
// import axios from "axios";
// import API_BASE_URL from "../api";

// function AddUser({ showMessage }) {
//   const [user, setUser] = useState({ name: "", email: "", baseCurrency: "USD" });
//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setUser({ ...user, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post(`${API_BASE_URL}/users`, user);
//       showMessage("✅ User added successfully!");
//       setUser({ name: "", email: "", baseCurrency: "USD" });
//     } catch (error) {
//       showMessage("❌ Error adding user");
//       console.error(error);
//     }
//   };

//   return (
//     <div className="p-4 border rounded-xl shadow-md w-80 mx-auto mt-5">
//       <h3 className="text-lg font-bold mb-3">Add User</h3>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="name"
//           placeholder="Name"
//           value={user.name}
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//           required
//         />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={user.email}
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//           required
//         />
//         <input
//           type="text"
//           name="baseCurrency"
//           placeholder="Base Currency"
//           value={user.baseCurrency}
//           onChange={handleChange}
//           className="border p-2 w-full mb-2"
//         />
//         <button type="submit" className="bg-blue-600 text-white w-full p-2 rounded">
//           Add User
//         </button>
//       </form>
//       {message && <p className="mt-2 text-sm">{message}</p>}
//     </div>
//   );
// }

// export default AddUser;

import { useState } from "react";
import axios from "axios";
import API_BASE_URL from "../api";

function AddUser({ showMessage }) {
  const [user, setUser] = useState({ name: "", email: "", baseCurrency: "USD" });

  const handleChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/users`, user);
      showMessage("✅ User added successfully!", "success");
      setUser({ name: "", email: "", baseCurrency: "USD" });
    } catch {
      showMessage("❌ Failed to add user", "error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-card">
      <input type="text" name="name" placeholder="Name" value={user.name} onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" value={user.email} onChange={handleChange} required />
      <input type="text" name="baseCurrency" placeholder="Currency" value={user.baseCurrency} onChange={handleChange} />
      <button type="submit">Add User</button>
    </form>
  );
}

export default AddUser;
