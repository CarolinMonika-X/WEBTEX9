const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const bcrypt = require('bcryptjs');
const User = require('./user');
const Donor = require('./donor');

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('Connection error:', err));

app.post('/api/signup', async (req, res) => {
  const { full_name, email, username, password } = req.body;
  if (!full_name || !email || !username || !password)
    return res.status(400).json({ error: 'All fields are required.' });
  try {
    const existingUser = await User.findOne({ $or: [{ username }, { email }] });
    if (existingUser)
      return res.status(400).json({ error: 'Username or Email already exists.' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ full_name, email, username, password: hashedPassword });
    await user.save();
    res.status(201).json({ success: true, message: 'Registration successful.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/login', async (req, res) => {
  const { usernameOrEmail, password } = req.body;
  if (!usernameOrEmail || !password)
    return res.status(400).json({ error: 'All fields are required.' });
  try {
    const user = await User.findOne({
      $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }]
    });
    if (!user)
      return res.status(400).json({ error: 'User not found.' });
    const pwMatch = await bcrypt.compare(password, user.password);
    if (!pwMatch)
      return res.status(400).json({ error: 'Invalid password.' });
    res.json({ success: true, message: 'Login successful.', user: { username: user.username, full_name: user.full_name } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/donors', async (req, res) => {
  try {
    const newDonor = new Donor(req.body);
    const savedDonor = await newDonor.save();
    res.status(201).json(savedDonor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get('/api/donors', async (req, res) => {
  try {
    const donors = await Donor.find(req.query);
    res.json(donors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
