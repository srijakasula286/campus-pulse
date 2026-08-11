function Notifications() {
  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <h2>🏫 NotifyHub</h2>

        <button onClick={() => window.location.href = "/student"}>
          Back
        </button>
      </header>

      <section className="welcome">
        <h1>📢 Notifications</h1>
        <p>Latest announcements from your campus</p>
      </section>

      <div className="notifications-container">

        <div className="notification-card placement">
          <span>Placement</span>
          <h2>TCS Campus Recruitment 2026</h2>
          <p>
            TCS is conducting campus recruitment for eligible students.
            Registration closes on August 15.
          </p>
          <small>Posted today</small>
        </div>

        <div className="notification-card academics">
          <span>Academics</span>
          <h2>Semester Examination Schedule</h2>
          <p>
            The semester examination schedule has been released.
            Students can check the examination dates.
          </p>
          <small>Posted yesterday</small>
        </div>

        <div className="notification-card events">
          <span>Events</span>
          <h2>Annual College Fest</h2>
          <p>
            The annual college fest will be conducted next month.
            Students can register for various events.
          </p>
          <small>Posted 2 days ago</small>
        </div>

        <div className="notification-card general">
          <span>General</span>
          <h2>College Holiday</h2>
          <p>
            The college will remain closed on the upcoming public holiday.
          </p>
          <small>Posted 3 days ago</small>
        </div>

      </div>

    </div>
  );
}

export default Notifications;