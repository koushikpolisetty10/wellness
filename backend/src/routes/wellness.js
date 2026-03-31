const express = require('express');
const router = express.Router();

// GET: Cohort overview for institution portal
router.get('/cohort', (req, res) => {
  res.json({ 
    success: true, 
    data: { averageWellness: 75, alerts: [] }
  });
});

// POST: Student daily checkin
router.post('/checkin', (req, res) => {
  const { sleepHours, stressLevel, mood, exercise, studyBreakRatio } = req.body;
  // TODO: Insert into Supabase database, detect burnout risk
  res.json({ 
    success: true, 
    message: 'Checkin received successfully' 
  });
});

module.exports = router;
