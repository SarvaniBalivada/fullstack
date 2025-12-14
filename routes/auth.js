const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const User = require('../models/user');

router.get('/signup', (req, res) => {
  res.render('auth/signup', { error: null });
});

router.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    const user = await User.create(name, email, hashedPassword);
    req.session.userId = user.id;
    res.redirect('/dashboard');
  } catch (err) {
    res.render('auth/signup', { error: 'Email already exists' });
  }
});

router.get('/signin', (req, res) => {
  res.render('auth/signin', { error: null });
});

router.post('/signin', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findByEmail(email);
  if (user && await bcrypt.compare(password, user.password)) {
    req.session.userId = user.id;
    res.redirect('/dashboard');
  } else {
    res.render('auth/signin', { error: 'Invalid credentials' });
  }
});

router.get('/signout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;