const FertilizerPlan = require('../models/Plan');
const Land = require('../models/Land');

// Standard NPK requirements (kg/acre) for demo purposes
const CROP_DATA = {
    'Wheat': { n: 50, p: 25, k: 20 },
    'Rice': { n: 40, p: 20, k: 20 },
    'Maize': { n: 60, p: 30, k: 30 },
    'Sugarcane': { n: 100, p: 50, k: 50 },
    'Cotton': { n: 45, p: 20, k: 20 }
};

// @desc    Generate a new fertilizer plan
// @route   POST /api/plans
// @access  Private (Farmer)
exports.generatePlan = async (req, res) => {
    try {
        const { landId, crop } = req.body;

        const land = await Land.findById(landId);
        if (!land) {
            return res.status(404).json({ message: 'Land not found' });
        }

        // 1. Calculate Base Requirements
        const baseReq = CROP_DATA[crop] || { n: 50, p: 50, k: 50 }; // Default

        // 2. Adjust based on Soil Type
        let soilFactor = 1.0;
        if (land.soilType === 'Sandy') soilFactor = 1.2; // Needs more leaching compensation
        if (land.soilType === 'Black' || land.soilType === 'Clay') soilFactor = 0.9; // Retains nutrients

        // 3. Calculate Total Needed for the Area (kg)
        const totalN = Math.round(baseReq.n * land.areaSize * soilFactor);
        const totalP = Math.round(baseReq.p * land.areaSize * soilFactor);
        const totalK = Math.round(baseReq.k * land.areaSize * soilFactor);

        // 4. Convert to Fertilizers (Approximate)
        // Urea (46% N) => 1kg N = 2.17 kg Urea
        // DAP (18% N, 46% P) => we prioritize DAP for P. 1kg P = 2.17 kg DAP. DAP also gives 0.39kg N for every 1kg P.
        // MOP (60% K) => 1kg K = 1.67 kg MOP

        const dapNeeded = Math.round(totalP * 2.17);
        const nFromDap = Math.round(dapNeeded * 0.18);

        const remainingN = Math.max(0, totalN - nFromDap);
        const ureaNeeded = Math.round(remainingN * 2.17);
        const mopNeeded = Math.round(totalK * 1.67);

        // 5. Generate Schedule
        const schedule = [
            {
                stage: 'Basal Dose (At Sowing)',
                action: `Apply ${Math.round(ureaNeeded * 0.3)}kg Urea, ${dapNeeded}kg DAP, ${mopNeeded}kg MOP`,
                dateOffset: 0
            },
            {
                stage: 'Vegetative Growth (20-25 days)',
                action: `Apply ${Math.round(ureaNeeded * 0.4)}kg Urea`,
                dateOffset: 25
            },
            {
                stage: 'Flowering Stage (40-45 days)',
                action: `Apply ${Math.round(ureaNeeded * 0.3)}kg Urea`,
                dateOffset: 45
            }
        ];

        const plan = await FertilizerPlan.create({
            farmer: req.user._id,
            land: landId,
            crop,
            recommendations: {
                urea: ureaNeeded,
                dap: dapNeeded,
                mop: mopNeeded,
                npk: 0,
                organic: 'Apply 2 tons of FYM/acre before sowing for best results.'
            },
            schedule
        });

        res.status(201).json(plan);

    } catch (error) {
        res.status(500).json({ message: 'Failed to generate plan', error: error.message });
    }
};

// @desc    Get all plans for a user
// @route   GET /api/plans
// @access  Private
exports.getPlans = async (req, res) => {
    try {
        let plans;
        if (req.user.role === 'officer') {
            plans = await FertilizerPlan.find({})
                .populate('farmer', 'name email')
                .populate('land', 'locationName areaSize');
        } else {
            plans = await FertilizerPlan.find({ farmer: req.user._id })
                .populate('land', 'locationName areaSize')
                .sort({ createdAt: -1 });
        }
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch plans', error: error.message });
    }
};
