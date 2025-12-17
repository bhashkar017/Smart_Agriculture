const express = require('express');
const router = express.Router();
const { applyForHousing, getApplications, updateApplicationStatus } = require('../controllers/housingController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, applyForHousing)
    .get(protect, getApplications);

router.route('/:id')
    .put(protect, admin, updateApplicationStatus);

module.exports = router;
