import React from "react";
import "./App.css"; // Uses the same .container background style

export default function Signup() {
  return (
    <div className="container">
      <div className="signup-card">
        <button className="back-btn">← Back</button>
        <h1 className="logo-text">
          TR<span className="logo-leaf">🌱</span>VE
        </h1>
        <h2>Sign up</h2>
        <p className="subtitle">Create Account</p>

        <form className="signup-form">
          <div className="input-group">
            <input type="text" placeholder="Name" required />
          </div>
          <div className="input-group">
            <input type="email" placeholder="E-mail" required />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Password" required />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Confirm Password" required />
          </div>

          <div className="terms">
            <input type="checkbox" required />
            <label>
              By signing in, you agree to our{" "}
              <a href="#">Terms and Conditions</a> |{" "}
              <a href="#">Privacy Policy</a>
            </label>
          </div>

          <button className="register-btn" type="submit">Register</button>
        </form>

        <p className="login-text">
          Have an Account? <a href="#">Login</a>
        </p>
      </div>
    </div>
  );
}
