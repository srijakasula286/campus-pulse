
import { useState } from "react";
import "./App.css";

import Login from "./login.jsx";
import Signup from "./signup.jsx";
import Student from "./Student.jsx";
import Faculty from "./Faculty.jsx";

function App() {
  const [page, setPage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const notifications = [
    {
      id: 1,
      title: "TCS Campus Recruitment Drive 2027 Batch",
      message:
        "TCS is conducting campus recruitment for eligible students.",
      type: "Placement",
    },
    {
      id: 2,
      title: "College Holiday for Regional Festival",
      message:
        "The college will remain closed on the announced festival holiday.",
      type: "General",
    },
    {
      id: 3,
      title: "Library Timing Updated for Semester Exams",
      message:
        "Library timings have been extended during the examination period.",
      type: "Academics",
    },
    {
      id: 4,
      title: "Semester Fee Payment Deadline Extended",
      message:
        "Students can complete their semester fee payment before the extended deadline.",
      type: "General",
    },
    {
      id: 5,
      title: "Mid Semester Exam Schedule Released",
      message:
        "The mid semester examination schedule has been released.",
      type: "Academics",
    },
    {
      id: 6,
      title: "HACK2.0 College Hackathon",
      message:
        "Registration is now open for the annual college hackathon.",
      type: "Events",
    },
  ];

  const filteredNotifications = notifications.filter((notification) => {
    const matchesCategory =
      selectedCategory === "All" ||
      notification.type === selectedCategory;

    const searchText = search.toLowerCase();

    const matchesSearch =
      notification.title.toLowerCase().includes(searchText) ||
      notification.message.toLowerCase().includes(searchText) ||
      notification.type.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  /* LOGIN */
  if (page === "login") {
    return (
      <Login
        onBack={() => setPage("home")}
        onSignup={() => setPage("signup")}
        onStudentLogin={() => setPage("student")}
        onFacultyLogin={() => setPage("faculty")}
      />
    );
  }

  /* SIGNUP */
  if (page === "signup") {
    return (
      <Signup
        onBack={() => setPage("home")}
        onLogin={() => setPage("login")}
      />
    );
  }

  /* STUDENT */
  if (page === "student") {
    return <Student onLogout={() => setPage("home")} />;
  }

  /* FACULTY */
  if (page === "faculty") {
    return <Faculty onLogout={() => setPage("home")} />;
  }

  /* HOME */
  return (
    <div className="app">

     {/* NAVBAR */}

<nav className="navbar">

  <div className="logo">
    Campus Pulse
  </div>

  <div className="nav-links">
    <a href="#home">Home</a>
    <a href="#announcements">Announcements</a>
    <a href="#events">Events</a>
    <a href="#urgent" className="urgent-link">
      🚨 Urgent
    </a>
    <a href="#contact">Contact</a>
  </div>

  <button
    className="login-button"
    onClick={() => setPage("login")}
  >
    Login →
  </button>

</nav>


      {/* HERO */}

      <header className="header" id="home">

        <div className="live-label">
          ● CAMPUS PULSE — LIVE
        </div>

        <h1>
          Never Miss a
          <span> Campus Update Again</span>
        </h1>

        <p>
          Your campus. Your updates. Your moment.
          <br />
          Stay connected with the latest announcements,
          events, academic updates, and placement opportunities.
        </p>

        <div className="hero-buttons">

          <button
            className="primary-button"
            onClick={() => {
              document
                .getElementById("announcements")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Announcements →
          </button>

          <button
            className="secondary-button"
            onClick={() => {
              document
                .getElementById("events")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore Events
          </button>

        </div>

        <div className="scroll-text">
          scroll to explore ↓
        </div>

      </header>


{/* LIVE TICKER */}

<div className="news-ticker">

  <div className="ticker-label">
    ● LIVE
  </div>

  <div className="news-track">

    <span>HACK2.0</span>

    <span>College Holiday for Regional Festival</span>

    <span>Library Timing Updated for Semester Exams</span>

    <span>Semester Fee Payment Deadline Extended</span>

    <span className="alert">
      🚨 TCS Campus Recruitment Drive 2027 Batch
    </span>

    <span className="alert">
      🚨 Mid Semester Exam Schedule Released
    </span>

    <span>HACK2.0</span>

    <span>College Holiday for Regional Festival</span>

    <span>Library Timing Updated for Semester Exams</span>

    <span>Semester Fee Payment Deadline Extended</span>

    <span className="alert">
      🚨 TCS Campus Recruitment Drive 2027 Batch
    </span>

    <span className="alert">
      🚨 Mid Semester Exam Schedule Released
    </span>

  </div>

</div>


      {/* STATS */}

      <section className="stats-section">

        <div className="section-label">
          BY THE NUMBERS
        </div>

        <h2>
          Real impact, every day
        </h2>

        <div className="stats-grid">

          <div className="stat-card">
            <strong>6</strong>
            <span>Total Notices</span>
          </div>

          <div className="stat-card">
            <strong>8</strong>
            <span>Upcoming Events</span>
          </div>

          <div className="stat-card">
            <strong>2</strong>
            <span>Urgent Alerts</span>
          </div>

          <div className="stat-card">
            <strong>6+</strong>
            <span>Departments</span>
          </div>

        </div>

      </section>


      {/* ANNOUNCEMENTS */}

      <section
        className="notifications"
        id="announcements"
      >

        <div className="section-label">
          CAMPUS UPDATES
        </div>

        <h2>
          Latest Announcements
        </h2>

        <p className="section-description">
          Stay informed about everything happening around campus.
        </p>

        <input
          type="text"
          className="search-box"
          placeholder="🔍 Search announcements..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="category-buttons">

          {["All", "Placement", "Academics", "Events", "General"].map(
            (category) => (
              <button
                key={category}
                className={
                  selectedCategory === category
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setSelectedCategory(category)
                }
              >
                {category}
              </button>
            )
          )}

        </div>

        <div className="notification-list">

          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div
                className="notification-card"
                key={notification.id}
              >

                <span className="badge">
                  {notification.type}
                </span>

                <h3>
                  {notification.title}
                </h3>

                <p>
                  {notification.message}
                </p>

              </div>
            ))
          ) : (
            <p className="no-results">
              No announcements found.
            </p>
          )}

        </div>

      </section>


      {/* FEATURES */}

      <section
        className="features-section"
        id="features"
      >

        <div className="section-label">
          WHY CAMPUS PULSE
        </div>

        <h2>
          Everything your campus needs
        </h2>

        <div className="features-grid">

          <div className="feature-card">
            <div className="feature-icon">📢</div>
            <h3>Instant Announcements</h3>
            <p>
              Get every college notice the moment it is posted —
              no delays, no missed updates.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🚨</div>
            <h3>Urgent Alert System</h3>
            <p>
              Exam deadlines, fee reminders and placement
              drives highlighted with priority alerts.
            </p>
          </div>

          <div
            className="feature-card"
            id="events"
          >
            <div className="feature-icon">📅</div>
            <h3>Live Event Tracker</h3>
            <p>
              Discover workshops, seminars and college events
              happening around your campus.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Smart Search & Filter</h3>
            <p>
              Find any notice instantly by category,
              keyword or announcement type.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Works Everywhere</h3>
            <p>
              Access Campus Pulse on mobile, tablet or desktop
              seamlessly.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Real-Time Updates</h3>
            <p>
              Stay updated with the latest campus information
              without constantly checking different groups.
            </p>
          </div>

        </div>

      </section>


      {/* FINAL CTA */}

      <section className="final-cta">

        <div className="cta-glow"></div>

        <div className="section-label">
          CAMPUS PULSE
        </div>

        <h2>
          Stay ahead. Stay informed.
        </h2>

        <p>
          All your college updates in one place — right now.
        </p>

        <div className="hero-buttons">

          <button
            className="primary-button"
            onClick={() => {
              document
                .getElementById("announcements")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Browse Notices →
          </button>

          <button
            className="secondary-button"
            onClick={() => setPage("login")}
          >
            🚨 View Campus
          </button>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <div className="logo">
          Campus Pulse
        </div>

        <p>
          © 2026 Campus Pulse. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;

