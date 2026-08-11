function DepartmentDashboard() {
  return (
    <div>
      <h1>🏢 Department Dashboard</h1>

      <p>Welcome to CampusHub</p>

      <hr />

      <h2>Department Management</h2>

      <button>Create Notification</button>

      <div>
        <h3>📢 Manage Notifications</h3>
        <p>View and manage department notifications.</p>
      </div>

      <div>
        <h3>🎓 Students</h3>
        <p>View students in your department.</p>
      </div>

      <div>
        <h3>👨‍🏫 Faculty</h3>
        <p>View faculty information.</p>
      </div>

      <div>
        <h3>📊 Reports</h3>
        <p>Department reports will appear here.</p>
      </div>

      <button onClick={() => window.location.href = "/login"}>
        Logout
      </button>
    </div>
  );
}

export default DepartmentDashboard;