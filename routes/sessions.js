const express = require('express');
const router = express.Router();
const Session = require('../models/session');
const Sport = require('../models/sport');

// Middleware to require login
router.use((req, res, next) => {
  if (!res.locals.user) {
    return res.redirect('/auth/signin');
  }
  next();
});

router.get('/', async (req, res) => {
  const sessions = await Session.findAll();
  const sports = await Sport.findAll();
  const sportMap = {};
  sports.forEach(sport => sportMap[sport.id] = sport.name);
  res.render('sessions/index', { sessions, sportMap });
});

router.get('/create', async (req, res) => {
  const sports = await Sport.findAll();
  res.render('sessions/create', { sports });
});

router.post('/create', async (req, res) => {
  const { sport_id, date, time, venue } = req.body;
  await Session.create(sport_id, res.locals.user.id, date, time, venue);
  res.redirect('/sessions');
});

router.post('/:id/join', async (req, res) => {
  const session = await Session.findById(req.params.id);
  if (session && session.status === 'active' && new Date(session.date) > new Date()) {
    await Session.join(req.params.id, res.locals.user.id);
  }
  res.redirect('/sessions');
});

router.post('/:id/cancel', async (req, res) => {
  const session = await Session.findById(req.params.id);
  if (session && session.creator_id === res.locals.user.id) {
    const { reason } = req.body;
    await Session.cancel(req.params.id, reason);
  }
  res.redirect('/sessions');
});

router.get('/my', async (req, res) => {
  const sessions = await Session.findAll();
  const mySessions = sessions.filter(s => s.creator_id === res.locals.user.id || s.players.includes(res.locals.user.id));
  const sports = await Sport.findAll();
  const sportMap = {};
  sports.forEach(sport => sportMap[sport.id] = sport.name);
  res.render('sessions/my', { sessions: mySessions, sportMap });
});

module.exports = router;