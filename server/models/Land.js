const mongoose = require('mongoose');

const LandSchema = new mongoose.Schema({
    farmer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    areaSize: {
        type: Number, // In acres or hectares
        required: true
    },
    soilType: {
        type: String, // e.g., Alluvial, Red, Black, Clay
        required: true
    },
    waterAvailability: {
        type: String, // e.g., High, Moderate, Low, Rainfed
        required: true
    },
    locationName: {
        type: String,
        required: true
    },
    coordinates: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Land', LandSchema);
