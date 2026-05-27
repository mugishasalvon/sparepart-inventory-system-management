const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../db');

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  try {
    await db.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hash]);
    res.json({ message: 'User created' });
  } catch (err) {
    res.status(400).json({ error: 'Username already exists' });
  }
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
  if (!rows.length) return res.status(401).json({ error: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, rows[0].password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
  req.session.userId = rows[0].id;
  req.session.username = rows[0].username;
  res.cookie('loggedIn', 'true', { httpOnly: false, maxAge: 86400000 });
  res.json({ message: 'Login successful', username: rows[0].username });
});

router.post('/logout', (req, res) => {
  req.session.destroy();
  res.clearCookie('loggedIn');
  res.json({ message: 'Logged out' });
});

router.get('/me', (req, res) => {
  if (req.session.userId) return res.json({ username: req.session.username });
  res.status(401).json({ error: 'Not authenticated' });
});

module.exports = router;
