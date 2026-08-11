function StudentDashboard() {
  function logout() {
    window.location.href = "/login";
  }

  return (
    <div className="dashboard-page">

      <header className="dashboard-header">
        <div className="logo">
          🏫 NotifyHub
        </div>

        <button onClick={logout} className="logout-button">
          Logout
        </button>
      </header>

      <section className="dashboard-hero">
        <h1>Welcome, Student 🎓</h1>
        <p>
          Stay updated with everything happening on your campus.
        </p>
      </section>

      <main className="dashboard-content">

        <h2>Student Dashboard</h2>

        <div className="dashboard-grid">

          <div className="dashboard-card">
            <div className="card-icon">📢</div>
            <h3>Notifications</h3>
            <p>
              View important campus announcements and notifications.
            </p>
            <button
              onClick={() => {
                window.location.href = "/notifications";
              }}
            >
              View Notifications
            </button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">📚</div>
            <h3>Academics</h3>
            <p>
              Check academic announcements, exams and schedules.
            </p>
            <button>
              View Academics
            </button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">💼</div>
            <h3>Placements</h3>
            <p>
              Find placement drives, internships and job opportunities.
            </p>
            <button>
              View Placements
            </button>
          </div>

          <div className="dashboard-card">
            <div className="card-icon">🎉</div>
            <h3>Events</h3>
            <p>
              Discover upcoming college events and activities.
            </p>
            <button>
              View Events
            </button>
          </div>

        </div>

      </main>

    </div>
  );
}

export default StudentDashboard;