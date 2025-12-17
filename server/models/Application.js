const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
    farmer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    aadhaarNumber: {
        type: String,
        required: true
    },
    annualIncome: {
        type: Number,
        required: true
    },
    currentHousingStatus: {
        type: String,
        required: true,
        enum: ['Kutcha', 'Semi-Pucca', 'Homeless']
    },
    description: {
        type: String
    },
    status: {
        type: String,
        default: 'Pending',
        enum: ['Pending', 'Approved', 'Rejected']
    },
    officerRemarks: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Application', ApplicationSchema);
