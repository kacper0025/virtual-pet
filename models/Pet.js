const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
    name: { type: String, required: true },
    hunger: { type: Number, default: 50, min: 0, max: 100 },
    happiness: { type: Number, default: 50, min: 0, max: 100 },
    energy: { type: Number, default: 50, min: 0, max: 100 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pet', petSchema);