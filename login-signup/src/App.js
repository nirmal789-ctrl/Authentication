import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Register from './Components/LoginSignup/Register.jsx';
import Home from './Components/Home/Home.jsx';
import ForgotPassword from './Components/ForgotPassword/ForgotPassword.jsx';
import Login from './Components/LoginSignup/Login.jsx';


function App() {
  const [userName, setUserName] = React.useState("");

  return (
    <Router>
      <Routes>
        <Route path="/" element={< Login  onSignupSuccess={name => { setUserName(name); window.location.href = '/home'; }} />} />
        <Route path="/Register" element={<Register name={userName} />} />
        <Route path="/home" element={<Home name={userName} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;

