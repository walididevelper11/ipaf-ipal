const mongoose = require('mongoose');

const machineSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    make: { type: String, required: true },
    model: { type: String, required: true },
    category: { type: String, required: true },
    serialNumber: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Machine', machineSchema);
