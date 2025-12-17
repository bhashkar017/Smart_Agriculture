const express = require('express');
const router = express.Router();
const { addLand, getLands, getLandById } = require('../controllers/landController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, addLand)
    .get(protect, getLands);

router.route('/:id')
    .get(protect, getLandById);

module.exports = router;
