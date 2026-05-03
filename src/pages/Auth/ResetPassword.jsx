import React, { useState } from 'react';
import "./Auth.css";

function ResetPassword({ onResetPassword }) {
  const [form, setForm] = useState({
    email: '',
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = e => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validate that new password and confirm password match
    if (form.newPassword !== form.confirmPassword) {
      setError('New password and confirm password do not match');
      return;
    }

    // Additional validation: check if new password is provided
    if (!form.newPassword) {
      setError('New password is required');
      return;
    }

    // Call the onResetPassword callback with form data
    if (onResetPassword) {
      onResetPassword({
        email: form.email,
        oldPassword: form.oldPassword,
        newPassword: form.newPassword
      });
    }

    // Show success message and reset form
    setSuccess(true);
    setForm({
      email: '',
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Reset Password</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <label htmlFor="oldPassword">Old Password</label>
          <input
            id="oldPassword"
            name="oldPassword"
            type="password"
            value={form.oldPassword}
            onChange={handleChange}
            placeholder="Old Password"
            required
          />
          <label htmlFor="newPassword">New Password</label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            value={form.newPassword}
            onChange={handleChange}
            placeholder="New Password"
            required
          />
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            required
          />
          <button type="submit">Reset Password</button>
        </form>
        
        {error && <div className="auth-message error-message">{error}</div>}
        {success && <div className="auth-message success-message">Password reset successfully!</div>}
      </div>
    </div>
  );
}

export default ResetPassword;
