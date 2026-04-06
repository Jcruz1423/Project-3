import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editingUserId, setEditingUserId] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Failed to fetch users:", err));
  }, []);

  const addUser = async () => {
    try {
      const res = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error("Failed to add user");
      const newUser = await res.json();
      setUsers([...users, newUser]);
      setName("");
      setEmail("");
    } catch (err) {
      console.error(err);
    }
  };

  // START EDITING user
  const startEditing = (user) => {
    setEditingUserId(user.id);
    setName(user.name);
    setEmail(user.email);
  };

  // UPDATE user
  const updateUser = async () => {
    try {
      const res = await fetch(`http://localhost:3000/users/${editingUserId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error("Failed to update user");
      const updatedUser = await res.json();
      setUsers(users.map(u => (u.id === editingUserId ? updatedUser : u)));
      setEditingUserId(null);
      setName("");
      setEmail("");
    } catch (err) {
      console.error(err);
    }
  };

  // DELETE user
  const deleteUser = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/users/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete user");
      setUsers(users.filter(user => user.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif" }}>
      <h1>User Manager</h1>

      <div style={{ marginBottom: "1rem" }}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "0.5rem" }}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginRight: "0.5rem" }}
        />
        <button onClick={editingUserId ? updateUser : addUser}>
          {editingUserId ? "Update User" : "Add User"}
        </button>
        {editingUserId && (
          <button onClick={() => { setEditingUserId(null); setName(""); setEmail(""); }} style={{ marginLeft: "0.5rem" }}>
            Cancel
          </button>
        )}
      </div>

      <div>
        {users.map(user => (
          <div key={user.id} style={{ marginBottom: "0.5rem" }}>
            <span>{user.name} - {user.email}</span>
            <button onClick={() => startEditing(user)} style={{ marginLeft: "0.5rem" }}>Edit</button>
            <button onClick={() => deleteUser(user.id)} style={{ marginLeft: "0.5rem" }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;