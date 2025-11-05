const mongoose = require('mongoose');

const donorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  contact: { type: String, required: true },
  city: { type: String, required: true },
  availableForEmergency: { type: Boolean, default: false }
}, { collection: 'donors' });

// Optional: Add indexes for faster lookup by bloodGroup and city (if you want filtering/search)
donorSchema.index({ bloodGroup: 1 });
donorSchema.index({ city: 1 });

module.exports = mongoose.model('Donor', donorSchema);
