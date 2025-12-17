const Application = require('../models/Application');

// @desc    Submit new housing application
// @route   POST /api/housing
// @access  Private (Farmer)
exports.applyForHousing = async (req, res) => {
    try {
        const { aadhaarNumber, annualIncome, currentHousingStatus, description } = req.body;

        // Check if already applied (Optional logic)
        const existingApp = await Application.findOne({ farmer: req.user._id, status: 'Pending' });
        if (existingApp) {
            return res.status(400).json({ message: 'You already have a pending application.' });
        }

        const application = await Application.create({
            farmer: req.user._id,
            aadhaarNumber,
            annualIncome,
            currentHousingStatus,
            description
        });

        res.status(201).json(application);
    } catch (error) {
        res.status(500).json({ message: 'Failed to submit application', error: error.message });
    }
};

// @desc    Get applications
// @route   GET /api/housing
// @access  Private
exports.getApplications = async (req, res) => {
    try {
        let applications;
        if (req.user.role === 'officer') {
            applications = await Application.find({}).populate('farmer', 'name email location');
        } else {
            applications = await Application.find({ farmer: req.user._id });
        }
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch applications', error: error.message });
    }
};

// @desc    Update application status (Officer only)
// @route   PUT /api/housing/:id
// @access  Private (Officer)
exports.updateApplicationStatus = async (req, res) => {
    try {
        const { status, remarks } = req.body;
        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({ message: 'Application not found' });
        }

        application.status = status;
        if (remarks) application.officerRemarks = remarks;

        await application.save();
        res.json(application);
    } catch (error) {
        res.status(500).json({ message: 'Failed to update application', error: error.message });
    }
};
