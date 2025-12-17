const Land = require('../models/Land');

// @desc    Add new land parcel
// @route   POST /api/land
// @access  Private (Farmer)
exports.addLand = async (req, res) => {
    try {
        const { areaSize, soilType, waterAvailability, locationName, coordinates } = req.body;

        const land = new Land({
            farmer: req.user._id,
            areaSize,
            soilType,
            waterAvailability,
            locationName,
            coordinates
        });

        const createdLand = await land.save();
        res.status(201).json(createdLand);
    } catch (error) {
        res.status(500).json({ message: 'Failed to add land', error: error.message });
    }
};

// @desc    Get all lands for logged in user (Farmer) OR all lands if Officer
// @route   GET /api/land
// @access  Private
exports.getLands = async (req, res) => {
    try {
        let lands;
        if (req.user.role === 'officer') {
            // Officer sees all lands (with farmer details)
            lands = await Land.find({}).populate('farmer', 'name email location');
        } else {
            // Farmer sees only their lands
            lands = await Land.find({ farmer: req.user._id });
        }
        res.json(lands);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch lands', error: error.message });
    }
};

// @desc    Get single land by ID
// @route   GET /api/land/:id
// @access  Private
exports.getLandById = async (req, res) => {
    try {
        const land = await Land.findById(req.params.id);

        if (land) {
            res.json(land);
        } else {
            res.status(404).json({ message: 'Land not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
