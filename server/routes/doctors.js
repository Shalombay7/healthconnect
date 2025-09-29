const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Doctor = require('../models/Doctor');

// Create a doctor (optional endpoint for seeding/admin use)
router.post('/', async (req, res) => {
  try {
    const { userId, name, specialization, location } = req.body;
    const doctor = new Doctor({
      userId: new mongoose.Types.ObjectId(userId),
      name,
      specialization,
      location,
    });
    await doctor.save();
    res.status(201).json(doctor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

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
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    const userId = new mongoose.Types.ObjectId(req.body.userId);
    if (!doctor.followers.includes(userId)) {
      doctor.followers.push(userId);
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
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
    if (isNaN(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be a number between 1 and 5' });
    }
    doctor.reviews.push({ userId, comment, rating: Number(rating) });
    const totalRatings = doctor.reviews.reduce((sum, r) => sum + r.rating, 0);
    doctor.rating = (totalRatings / doctor.reviews.length).toFixed(1);
    await doctor.save();
    res.json({ message: 'Rated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;