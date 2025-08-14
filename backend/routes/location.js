// routes/location.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authmiddleware');

router.get('/', auth, (req, res) => {
  res.json({ message: 'Location accessed successfully', user: req.user });
});

module.exports = router;
