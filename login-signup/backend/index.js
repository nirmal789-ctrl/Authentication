import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import User from './models/User.js';
import bcrypt from 'bcryptjs';


dotenv.config();
console.log('Loaded MONGODB_URI:', process.env.MONGODB_URI);



const app = express();
app.use(cors());

app.use(express.json()); 
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.error('MongoDB connection error:', err));



const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();

let otpStore = {};

const sendDummyOtp = async (email) => {
  const otp = generateOtp();
  otpStore[email] = otp;
  console.log(`OTP for ${email}: ${otp}`);
  return otp;
  };


app.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ error: 'User already exists.' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({name, email, password: hashedPassword});
    res.status(201).json({ user, message: 'User registered successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

app.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }
  try {
    const otp = await sendDummyOtp(email);
    res.status(200).json({ message: 'Reset password OTP has been generated.', otp });
  } catch (err) {
    console.error('Error generating OTP:', err);
    res.status(500).json({ error: 'Failed to generate OTP.' });
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'User do not exist' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid password.' });
    }
    res.status(200).json({ message: 'Login successful.', user });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  } 
});

app.get('/username', async (req, res) => {
  const { email } = req.query;
  if (!email) {
    return res.status(400).json({ error: 'Email is required.' });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }
    res.json({ name: user.name });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user.' });
  }
});

// Add OTP verify endpoint
app.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ error: 'Email and OTP are required.' });
  }
  if (otpStore[email] && otpStore[email] === otp) {
    delete otpStore[email]; // Invalidate OTP after use
    return res.status(200).json({ message: 'OTP verified successfully.' });
  } else {
    return res.status(401).json({ error: 'Invalid OTP.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



