const express = require('express');
const router = express.Router();
const Session = require('../models/session');

// Middleware to check if admin
router.use((req, res, next) => {
  if (!res.locals.user || res.locals.user.role !== 'admin') {
    return res.status(403).send('Access denied');
  }
  next();
});

// Sports management routes removed - not implemented in current version

router.get('/reports', async (req, res) => {
  // Simple reports: number of sessions, sports popularity
  const sessions = await Session.findAll();
  const sports = await Sport.findAll();
  const sessionCount = sessions.length;
  const sportPopularity = {};
  sessions.forEach(session => {
    sportPopularity[session.sport_id] = (sportPopularity[session.sport_id] || 0) + 1;
  });
  res.render('admin/reports', { sessionCount, sportPopularity, sports });
});

module.exports = router;