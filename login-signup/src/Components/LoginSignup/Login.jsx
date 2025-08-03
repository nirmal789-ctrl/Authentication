import React from 'react';
import './LoginSignup.css';

import padlock_icon from '../../Assets/padlock.png';
import mail_icon from '../../Assets/mail.png';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLoginSuccess }) => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [emailError, setEmailError] = React.useState("");
  const [passwordError, setPasswordError] = React.useState("");
  const [apiMessage, setApiMessage] = React.useState("");

  const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordPattern = /^(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");
    setApiMessage("");

    let valid = true;

    if (!emailPattern.test(email)) {
      setEmailError("Invalid email format.");
      valid = false;
    }

    if (!passwordPattern.test(password)) {
      setPasswordError("Password must be at least 8 characters and contain a special character.");
      valid = false;
    }

    if (!valid) return;

    try {
      const res = await fetch('http://localhost:5001/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password })
      });

      const data = await res.json();

      if (res.ok) {
        const user = data.user || {};
        localStorage.setItem('user', JSON.stringify(user));
        setApiMessage(data.message || 'Login successful!');
        if (onLoginSuccess) onLoginSuccess(data);

        setTimeout(() => navigate('/home'),{ state : {userData:user}});
      } else {
        setApiMessage(data.error || 'Login failed.');
      }
    } catch (err) {
      setApiMessage('Network error.');
    }
  };

  return (
    <div className='container'>
      <div className="header">
        <div className="text">Login</div>
      </div>

      <form onSubmit={handleSubmit} autoComplete="off">
        <div className="inputs grid-inputs">
          <div className="input">
            <img className="input-icon" src={mail_icon} alt="Email Icon" />
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          {emailError && (
            <div style={{ color: 'red', fontSize: '0.9em', marginLeft: '44px' }}>{emailError}</div>
          )}

          <div className="input">
            <img className="input-icon" src={padlock_icon} alt="Password Icon" />
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </div>
          {passwordError && (
            <div style={{ color: 'red', fontSize: '0.9em', marginLeft: '44px' }}>{passwordError}</div>
          )}
        </div>

        <div className="forgot-password-row">
          <button
            type="button"
            className="forgot-password-link"
            onClick={() => navigate('/forgot-password')}
          >
            Forgot password?
          </button>
        </div>

        <div className="submit-container">
          <button className="submit primary" type="submit">
            Log In
          </button>
          <button
            className="submit secondary"
            type="button"
            onClick={() => navigate('/register')}
          >
           Sign Up
          </button>
        </div>

        {apiMessage && (
          <div
            style={{
              marginTop: '16px',
              textAlign: 'center',
              color: apiMessage.toLowerCase().includes('success') ? 'green' : 'red'
            }}
          >
            {apiMessage}
          </div>
        )}
      </form>
    </div>
  );
};

export default Login;
