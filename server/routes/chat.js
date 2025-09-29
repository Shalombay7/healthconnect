const express = require('express');
const router = express.Router();
const Message = require('../models/Message');

// Get chat history for a room
router.get('/:roomId', async (req, res) => {
  try {
    const messages = await Message.find({ roomId: req.params.roomId });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Save a new message
router.post('/', async (req, res) => {
  try {
    const { roomId, senderId, message } = req.body;
    const newMessage = new Message({ roomId, senderId, message });
    await newMessage.save();
    res.status(201).json(newMessage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;