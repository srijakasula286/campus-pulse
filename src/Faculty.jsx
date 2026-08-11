import { useState } from "react";

function Faculty({ onLogout }) {
  const [section, setSection] = useState("dashboard");

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("General");

  const [notifications, setNotifications] = useState(() => {
    const savedNotifications =
      localStorage.getItem("campusNotifications");

    return savedNotifications
      ? JSON.parse(savedNotifications)
      : [];
  });

  const handleAddNotification = (e) => {
    e.preventDefault();

    if (!title || !message) {
      alert("Please enter notification title and message.");
      return;
    }

    const newNotification = {
      id: Date.now(),
      title: title,
      message: message,
      type: type,
    };

    const updatedNotifications = [
      ...notifications,
      newNotification,
    ];

    setNotifications(updatedNotifications);

    localStorage.setItem(
      "campusNotifications",
      JSON.stringify(updatedNotifications)
    );

    setTitle("");
    setMessage("");
    setType("General");

    alert("Notification added successfully!");

    setSection("notifications");
  };

  return (
    <div className="faculty-page">

      {/* NAVBAR */}

      <nav className="faculty-navbar">

        <div className="logo">
          Campus Pulse
        </div>

        <div>

          <button
            className="faculty-nav-button"
            onClick={() => setSection("dashboard")}
          >
            Dashboard
          </button>

          <button
            className="logout-button"
            onClick={onLogout}
          >
            Logout
          </button>

        </div>

      </nav>

      <div className="faculty-container">

        {/* DASHBOARD */}

        {section === "dashboard" && (
          <>
            <h1>Faculty Dashboard</h1>

            <p className="welcome-text">
              Welcome to the Campus Pulse Faculty Dashboard!
            </p>

            <div className="faculty-cards">

              <div className="faculty-card">

                <h2>📢 Post Notification</h2>

                <p>
                  Create and publish important notifications
                  for students.
                </p>

                <button
                  onClick={() => setSection("create")}
                >
                  Create Notification
                </button>

              </div>

              <div className="faculty-card">

                <h2>📋 My Notifications</h2>

                <p>
                  View notifications created by you.
                </p>

                <button
                  onClick={() => setSection("notifications")}
                >
                  View Notifications
                </button>

              </div>

              <div className="faculty-card">

                <h2>📚 Academic Updates</h2>

                <p>
                  Share examination schedules,
                  assignments and academic information.
                </p>

                <button
                  onClick={() => {
                    setType("Academics");
                    setSection("create");
                  }}
                >
                  Add Academic Update
                </button>

              </div>

              <div className="faculty-card">

                <h2>🎉 Events</h2>

                <p>
                  Add workshops, seminars and college events.
                </p>

                <button
                  onClick={() => {
                    setType("Events");
                    setSection("create");
                  }}
                >
                  Add Event
                </button>

              </div>

            </div>
          </>
        )}

        {/* CREATE NOTIFICATION */}

        {section === "create" && (
          <>
            <button
              onClick={() => setSection("dashboard")}
            >
              ← Back to Dashboard
            </button>

            <h1>📢 Create Notification</h1>

            <form
              className="notification-form"
              onSubmit={handleAddNotification}
            >

              <label>Notification Title</label>

              <input
                type="text"
                placeholder="Enter notification title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <label>Category</label>

              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Placement">
                  Placement
                </option>

                <option value="Academics">
                  Academics
                </option>

                <option value="Events">
                  Events
                </option>

                <option value="General">
                  General
                </option>
              </select>

              <label>Message</label>

              <textarea
                placeholder="Enter notification message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows="6"
              />

              <button type="submit">
                Publish Notification
              </button>

            </form>
          </>
        )}

        {/* MY NOTIFICATIONS */}

        {section === "notifications" && (
          <>
            <button
              onClick={() => setSection("dashboard")}
            >
              ← Back to Dashboard
            </button>

            <h1>📋 My Notifications</h1>

            {notifications.length === 0 ? (
              <p>
                You haven't created any notifications yet.
              </p>
            ) : (
              <div className="notification-list">

                {notifications.map((notification) => (
                  <div
                    className="notification-card"
                    key={notification.id}
                  >

                    <span className="badge">
                      {notification.type}
                    </span>

                    <h2>
                      {notification.title}
                    </h2>

                    <p>
                      {notification.message}
                    </p>

                  </div>
                ))}

              </div>
            )}

          </>
        )}

      </div>

    </div>
  );
}

export default Faculty;