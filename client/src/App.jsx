import React, { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export default function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");

  useEffect(() => {
    async function loadUsers() {
      try {
        const response = await fetch(`${API_URL}/api/users`);
        if (!response.ok) {
          throw new Error("Could not load users.");
        }
        setUsers(await response.json());
      } catch {
        setError("Could not connect to the server. Make sure the backend is running.");
      } finally {
        setIsLoading(false);
      }
    }

    loadUsers();
  }, []);

  async function handleDelete(userId) {
    setError("");
    setDeletingId(userId);

    try {
      const response = await fetch(`${API_URL}/api/users/${encodeURIComponent(userId)}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not delete user.");
      }

      setUsers((currentUsers) =>
        currentUsers.filter((user) => user.id !== userId),
      );
    } catch (requestError) {
      setError(requestError.message || "Could not connect to the server.");
    } finally {
      setDeletingId("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSaving(true);

    try {
      const response = await fetch(`${API_URL}/api/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age: Number(age) }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not create user.");
      }

      setUsers((currentUsers) => [...currentUsers, data]);
      setName("");
      setAge("");
    } catch (requestError) {
      setError(requestError.message || "Could not connect to the server.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="page">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">U</div>
        <div>
          <p className="eyebrow">SIMPLE DIRECTORY</p>
          <h1>User storage</h1>
        </div>
      </header>

      <section className="content-grid">
        <section className="panel form-panel" aria-labelledby="create-heading">
          <div className="section-heading">
            <div className="heading-icon" aria-hidden="true">+</div>
            <div>
              <p className="eyebrow">GET STARTED</p>
              <h2 id="create-heading">Add a user</h2>
            </div>
          </div>
          <p className="muted">Enter a name and age to add someone to your directory.</p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="e.g. Alex Morgan"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              maxLength={100}
            />

            <label htmlFor="age">Age</label>
            <input
              id="age"
              name="age"
              type="number"
              placeholder="e.g. 28"
              value={age}
              onChange={(event) => setAge(event.target.value)}
              min="0"
              step="1"
              required
            />

            {error && <p className="error-message" role="alert">{error}</p>}

            <button type="submit" disabled={isSaving}>
              {isSaving ? "Adding user..." : "Add user"}
              {!isSaving && <span aria-hidden="true">→</span>}
            </button>
          </form>
        </section>

        <section className="panel list-panel" aria-labelledby="users-heading">
          <div className="list-heading">
            <div>
              <p className="eyebrow">YOUR DIRECTORY</p>
              <h2 id="users-heading">Users <span className="user-count">{users.length}</span></h2>
            </div>
            <span className="live-indicator"><span /> LIVE</span>
          </div>

          {isLoading ? (
            <p className="empty-state">Loading users...</p>
          ) : users.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon" aria-hidden="true">♙</div>
              <h3>No users yet</h3>
              <p>Add your first user with the form.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">USER</th>
                    <th scope="col">AGE</th>
                    <th scope="col">ID</th>
                    <th scope="col">ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td><span className="avatar">{user.name.charAt(0).toUpperCase()}</span>{user.name}</td>
                      <td>{user.age}</td>
                      <td><code title={user.id}>{user.id}</code></td>
                      <td>
                        <button
                          className="delete-button"
                          type="button"
                          onClick={() => handleDelete(user.id)}
                          disabled={Boolean(deletingId)}
                        >
                          {deletingId === user.id ? "Deleting..." : "Delete"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </section>

      <footer>Simple user storage <span>·</span> Data is held in memory while the server is running.</footer>
    </main>
  );
}
