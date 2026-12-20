const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    mobile: { type: String, trim: true, default: '' },
    password: { type: String, required: true },
    ipafId: { type: String, default: '1011 0265 7126 126' },
    certificateNo: { type: String, required: true, unique: true },
    categoriesText: {
      type: String,
      default: 'Mobile Vertical (3a), Mobile Boom (3b)',
    },
    typesShort: { type: String, default: '3a, 3b' },
    dateAssessed: { type: String, required: true },
    expiryDate: { type: String, required: true },
    trainingCentre: {
      type: String,
      default: 'LiftWise Training Establishment',
    },
    photoUrl: { type: String, default: '' },
    certificateUrl: { type: String, default: '' },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
