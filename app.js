const express = require('express');
const path = require('path');
const session = require('express-session');
const bodyParser = require('body-parser');
const pool = require('./db');

const app = express();

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(session({
  secret: 'sports-scheduler-secret',
  resave: false,
  saveUninitialized: true
}));

// Middleware to set user
app.use(async (req, res, next) => {
  try {
    if (req.session.userId) {
      console.log('Setting user for session:', req.session.userId);
      const User = require('./models/user');
      res.locals.user = await User.findById(req.session.userId);
      console.log('User set:', res.locals.user ? res.locals.user.name : 'null');
    } else {
      res.locals.user = null;
    }
    next();
  } catch (error) {
    console.error('Error in user middleware:', error);
    res.locals.user = null;
    next(); // Continue without setting user if there's an error
  }
});

// Routes
app.get('/', (req, res) => {
  res.render('index');
});

app.get('/dashboard', (req, res) => {
  if (!req.session.userId) return res.redirect('/auth/signin');
  res.render('dashboard');
});

app.use('/auth', require('./routes/auth'));
app.use('/admin', require('./routes/admin'));
app.use('/sessions', require('./routes/sessions'));
// Placeholder for other routes
// app.use('/player', require('./routes/player'));

const PORT = process.env.PORT || 3001;

// Add error handling for the server
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});