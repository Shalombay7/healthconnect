const express = require('express');
const router = express.Router();
const Doctor = require('../models/Doctor');

// Search doctors by specialization or location
router.get('/search', async (req, res) => {
  const { specialization, location, keyword } = req.query;
  const query = {};
  if (specialization) query.specialization = new RegExp(specialization, 'i');
  if (location) query.location = new RegExp(location, 'i');
  if (keyword) query.name = new RegExp(keyword, 'i');
  try {
    const doctors = await Doctor.find(query);
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Follow a doctor
router.post('/:id/follow', async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor.followers.includes(req.body.userId)) {
      doctor.followers.push(req.body.userId);
      await doctor.save();
    }
    res.json({ message: 'Followed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Rate a doctor
router.post('/:id/rate', async (req, res) => {
  try {
    const { userId, rating, comment } = req.body;
    const doctor = await Doctor.findById(req.params.id);
    doctor.reviews.push({ userId, comment, rating });
    doctor.rating = (doctor.reviews.reduce((sum, r) => sum + r.rating, 0) / doctor.reviews.length).toFixed(1);
    await doctor.save();
    res.json({ message: 'Rated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;