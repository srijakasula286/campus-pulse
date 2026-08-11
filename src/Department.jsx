function Department() {
  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <h2>🏫 NotifyHub</h2>

        <button onClick={() => window.location.href = "/"}>
          Logout
        </button>
      </header>

      <section className="welcome">
        <h1>Department Dashboard 🏢</h1>
        <p>Manage department notifications and announcements.</p>
      </section>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h3>📢 Notifications</h3>
          <p>Publish important department announcements.</p>
          <button>Create Notification</button>
        </div>

        <div className="dashboard-card">
          <h3>👨‍🎓 Students</h3>
          <p>Manage students in your department.</p>
          <button>View Students</button>
        </div>

        <div className="dashboard-card">
          <h3>👩‍🏫 Faculty</h3>
          <p>View faculty members in your department.</p>
          <button>View Faculty</button>
        </div>

        <div className="dashboard-card">
          <h3>💼 Placements</h3>
          <p>Manage department placement updates.</p>
          <button>Manage Placements</button>
        </div>

      </div>

    </div>
  );
}

export default Department;