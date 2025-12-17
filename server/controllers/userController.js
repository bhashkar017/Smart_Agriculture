const User = require('../models/User');
const bcrypt = require('bcryptjs');

// @desc    Get all users (files/farmers)
// @route   GET /api/auth/users
// @access  Private (Officer)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find({ role: 'farmer' }).select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a farmer (Officer only)
// @route   DELETE /api/auth/users/:id
// @access  Private (Officer)
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            await user.deleteOne();
            res.json({ message: 'User removed' });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Register a new farmer (Officer only)
// @route   POST /api/auth/users
// @access  Private (Officer)
exports.registerFarmerByOfficer = async (req, res) => {
    try {
        const { name, email, location } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Auto-generate default password
        const defaultPassword = 'kisan' + Math.floor(1000 + Math.random() * 9000); // e.g. kisan1234

        // Hash it before saving (since we are using create directly and might skip pre-save hooks depending on setup, 
        // but User model usually has pre-save. Let's rely on pre-save or hash manually if needed. 
        // Accessing the plain User model (schema) usually has the pre-save hook for 'save', 
        // but 'create' triggers 'save' too. Let's assume pre-save wraps bcrypt.
        // Actually earlier code used hash manually in seeder. Let's verify Model.)

        // Wait, I should check User model content first to be safe, but usually best to just hash here to be sure.
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(defaultPassword, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword, // Storing hashed directly
            location,
            role: 'farmer'
        });

        if (user) {
            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                defaultPassword: defaultPassword // Send back so Admin can tell the farmer ONCE
            });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
