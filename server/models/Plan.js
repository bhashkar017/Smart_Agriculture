const mongoose = require('mongoose');

const FertilizerPlanSchema = new mongoose.Schema({
    farmer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    land: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Land',
        required: true
    },
    crop: {
        type: String,
        required: true
    },
    targetYield: {
        type: Number // Optional
    },
    recommendations: {
        urea: { type: Number, default: 0 }, // kg
        dap: { type: Number, default: 0 }, // kg
        mop: { type: Number, default: 0 }, // kg
        npk: { type: Number, default: 0 }, // kg
        organic: { type: String }
    },
    schedule: [
        {
            stage: String, // e.g., Basal, Vegetative, Flowering
            action: String,
            dateOffset: Number // Days from sowing
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('FertilizerPlan', FertilizerPlanSchema);
