const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getUserProfile } = require('../controllers/authController');
const { getAllUsers, deleteUser, registerFarmerByOfficer } = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);
router.route('/users')
    .get(protect, admin, getAllUsers)
    .post(protect, admin, registerFarmerByOfficer);
router.route('/users/:id').delete(protect, admin, deleteUser);

module.exports = router;
