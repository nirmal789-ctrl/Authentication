import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginSignup.css';
import user_icon from '../../Assets/user.png';
import padlock_icon from '../../Assets/padlock.png';
import mail_icon from '../../Assets/mail.png';

  const Register = ({ onSignupSuccess }) => {
  const navigate = useNavigate();

  const [name, setName] = React.useState("");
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
      const res = await fetch('http://localhost:5001/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email: email.trim().toLowerCase(), password }),
      });

      const data = await res.json();

      if (res.ok) {
        setApiMessage(data.message || 'Signup successful!');
        if (onSignupSuccess) onSignupSuccess(name);

        
        setTimeout(() => navigate('/login'), 1000);
      } else {
        setApiMessage(data.error || 'Signup failed.');
      }
    } catch (err) {
      setApiMessage('Network error.');
    }
  };

  return (
    <div className='container'>
      <div className="header">
        <div className="text">Register</div>
      </div>

      <form onSubmit={handleSubmit} autoComplete="off">
        <div className="inputs grid-inputs">
          <div className="input">
            <img className="input-icon" src={user_icon} alt="User Icon" />
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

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
              minLength={8}
              required
            />
          </div>
          {passwordError && (
            <div style={{ color: 'red', fontSize: '0.9em', marginLeft: '44px' }}>{passwordError}</div>
          )}
        </div>

        <div className="submit-container">
          <button className="submit primary" type="submit">
            Sign Up
          </button>
          <button
            className="submit secondary"
            type="button"
            onClick={() => navigate('/login')}
          >
            Log In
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

export default Register;
