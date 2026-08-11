function FacultyDashboard() {
  return (
    <div>
      <h1>👩‍🏫 Faculty Dashboard</h1>

      <p>Welcome to CampusHub</p>

      <hr />

      <h2>📢 Notifications</h2>

      <button>Create Notification</button>

      <div>
        <h3>📋 My Notifications</h3>
        <p>Your published notifications will appear here.</p>
      </div>

      <div>
        <h3>🎓 Students</h3>
        <p>Student-related information will appear here.</p>
      </div>

      <div>
        <h3>📅 Events</h3>
        <p>Manage college events here.</p>
      </div>

      <button onClick={() => window.location.href = "/login"}>
        Logout
      </button>
    </div>
  );
}

export default FacultyDashboard;