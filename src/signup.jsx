import { useState } from "react";

function Signup({ onBack, onLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    alert("Account created successfully!");

    onLogin();
  };

  return (
    <div className="signup-page">
      <div className="signup-container">

        <button className="back-button" onClick={onBack}>
          ← Back to Home
        </button>

        <h1>Campus Pulse</h1>

        <h2>Create an Account</h2>

        <p>
          Sign up to stay updated with campus notifications.
        </p>

        <form onSubmit={handleSignup}>

          <label>Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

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
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label>Confirm Password</label>

          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            type="submit"
            className="signup-submit"
          >
            Sign Up
          </button>

        </form>

        <p className="login-text">
          Already have an account?

          <button
            type="button"
            className="login-link"
            onClick={onLogin}
          >
            Login
          </button>
        </p>

      </div>
    </div>
  );
}

export default Signup;