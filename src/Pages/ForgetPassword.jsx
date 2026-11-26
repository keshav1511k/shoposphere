
import React from 'react';
import './ForgetPassword.css';

const ForgetPassword = () => {
  return (
    <div className="forget-password">

      <div className="forget-password-card">

        <div className="forget-icon">
          <i className="fa-solid fa-lock"></i>
        </div>

        <h1>Forgot Password?</h1>

        <p className="forget-description">
          Don't worry! It happens. Enter your registered
          email address and we'll help you reset your password.
        </p>

        <form>

          <div className="forget-input-group">
            <label htmlFor="email">Email Address</label>

            <input
              type="email"
              id="email"
              placeholder="Enter your email address"
            />
          </div>

          <button type="submit">
            Send Reset Link
          </button>

        </form>

        <a href="/login" className="back-to-login">
          <i className="fa-solid fa-arrow-left"></i>
          Back to Login
        </a>

        <div className="home-link">
          <a href="/">
            <i className="fa-solid fa-house"></i>
            Back to Home
          </a>
        </div>

      </div>

    </div>
  );
};

export default ForgetPassword;
