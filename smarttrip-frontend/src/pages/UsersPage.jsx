import { useEffect, useState } from "react";
import axios from "axios";
import API_BASE_URL from "../api";

export default function UsersPage({ showMessage }) {
  const [users, setUsers] = useState([]);
  const [count, setCount] = useState(0);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/users`);
      setUsers(res.data);
      const countRes = await axios.get(`${API_BASE_URL}/users/count`);
      setCount(countRes.data);
    } catch {
      showMessage("❌ Failed to load users", "error");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="page">
      <h2>👥 Registered Users ({count})</h2>
      <div className="form-card">
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> ({user.email}) | 💱 {user.baseCurrency}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
