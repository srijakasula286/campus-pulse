import { useState } from "react";
import "./App.css";
import Login from "./Login";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [notifications] = useState([
    {
      id: 1,
      title: "TCS Campus Recruitment 2026",
      message:
        "TCS is conducting campus recruitment for eligible final-year students. Registration closes on August 15.",
      type: "Placement",
    },
    {
      id: 2,
      title: "Infosys Internship Opportunity",
      message:
        "Applications are open for the Infosys Summer Internship Program.",
      type: "Placement",
    },
    {
      id: 3,
      title: "Semester Examination Timetable",
      message:
        "The semester examination timetable has been released.",
      type: "Academics",
    },
    {
      id: 4,
      title: "Assignment Submission Deadline",
      message:
        "The deadline for submitting the Data Structures assignment is August 12.",
      type: "Academics",
    },
    {
      id: 5,
      title: "AI & Machine Learning Workshop",
      message:
        "A hands-on AI and Machine Learning workshop will be conducted in Seminar Hall 2.",
      type: "Events",
    },
    {
      id: 6,
      title: "College Hackathon 2026",
      message:
        "Registration is now open for the annual college hackathon.",
      type: "Events",
    },
    {
      id: 7,
      title: "College ID Card Renewal",
      message:
        "Students whose ID cards are damaged or expired can apply for a new ID card.",
      type: "General",
    },
    {
      id: 8,
      title: "Scholarship Application",
      message:
        "Eligible students can submit their scholarship applications before the deadline.",
      type: "General",
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredNotifications = notifications.filter((notification) => {
    const matchesCategory =
      selectedCategory === "All" ||
      notification.type === selectedCategory;

    const matchesSearch =
      notification.title.toLowerCase().includes(search.toLowerCase()) ||
      notification.message.toLowerCase().includes(search.toLowerCase()) ||
      notification.type.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

   if (showLogin) {
  return <Login />;
}

return (
  <div className="app">

    <nav className="navbar">
      <div className="logo">
        🏫 CampusHub
      </div>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Placements</a>
        <a href="#">Academics</a>
        <a href="#">Events</a>
        <a href="#">General</a>
      </div>

      <button
  className="login-button"
  onClick={() => setShowLogin(true)}
>
  Login
</button>
    </nav>

    <header className="header">
        <h1>Campus Notification Hub</h1>
        <p>Stay updated with everything happening on campus</p>
      </header>

      <main className="container">

        <section className="notifications">

          <h2>Latest Notifications</h2>

          <input
            type="text"
            className="search-box"
            placeholder="🔍 Search notifications..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="category-buttons">

            <button onClick={() => setSelectedCategory("All")}>
              All
            </button>

            <button onClick={() => setSelectedCategory("Placement")}>
              Placement
            </button>

            <button onClick={() => setSelectedCategory("Academics")}>
              Academics
            </button>

            <button onClick={() => setSelectedCategory("Events")}>
              Events
            </button>

            <button onClick={() => setSelectedCategory("General")}>
              General
            </button>

          </div>

          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div
                className="notification-card"
                key={notification.id}
              >

                <span className="badge">
                  {notification.type}
                </span>

                <h3>{notification.title}</h3>

                <p>{notification.message}</p>

              </div>
            ))
          ) : (
            <p>No notifications found.</p>
          )}

        </section>

      </main>

    </div>
  );
}

export default App;