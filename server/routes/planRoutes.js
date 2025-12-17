const express = require('express');
const router = express.Router();
const { generatePlan, getPlans } = require('../controllers/planController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, generatePlan)
    .get(protect, getPlans);

module.exports = router;
