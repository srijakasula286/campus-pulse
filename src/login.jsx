import { useState } from "react";

function Login({ onBack, onSignup, onStudentLogin, onFacultyLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Student");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    if (role === "Student") {
      onStudentLogin();
    } else {
      onFacultyLogin();
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        <button className="back-button" onClick={onBack}>
          ← Back to Home
        </button>

        <h1>Campus Pulse</h1>

        <h2>Welcome Back!</h2>

        <p>
          Login to stay updated with campus notifications.
        </p>

        <form onSubmit={handleLogin}>

          <label>Login As</label>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="Student">Student</option>
            <option value="Faculty">Faculty</option>
          </select>

          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="login-submit"
          >
            Login
          </button>

        </form>

        <p className="signup-text">
          Don't have an account?

          <button
            type="button"
            className="signup-link"
            onClick={onSignup}
          >
            Sign Up
          </button>
        </p>

      </div>
    </div>
  );
}

export default Login;