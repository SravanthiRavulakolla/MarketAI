const mongoose = require('mongoose');

const pitchSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  productName: {
    type: String,
    required: true,
    trim: true
  },
  productDescription: {
    type: String,
    required: true
  },
  customerPersona: {
    type: String,
    required: true
  },
  industry: {
    type: String,
    required: true
  },
  customerType: {
    type: String,
    required: true
  },
  budgetPreference: {
    type: String,
    required: true
  },
  generatedPitch: {
    type: String,
    required: true
  },
  valueProposition: {
    type: String,
    required: true
  },
  differentiators: {
    type: [String],
    required: true
  },
  callToAction: {
    type: String,
    required: true
  },
  explanation: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient querying by user
pitchSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Pitch', pitchSchema);
