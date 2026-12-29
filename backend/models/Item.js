const mongoose = require('mongoose');

const required = (label) => [true, `${label} is required`];
const text = (label, max) => ({
  type: String,
  required: required(label),
  trim: true,
  maxlength: [max, `${label} cannot exceed ${max} characters`],
});

const itemSchema = new mongoose.Schema(
  {
    itemName: text('Item name', 100),
    description: text('Description', 1000),
    reportType: {
      type: String,
      required: required('Report type'),
      enum: { values: ['Lost', 'Found'], message: 'Report type must be Lost or Found' },
    },
    category: {
      type: String,
      required: required('Category'),
      enum: {
        values: ['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'],
        message: 'Invalid category',
      },
    },
    location: text('Location', 150),
    reportDate: {
      type: Date,
      required: required('Report date'),
      validate: {
        // one day of slack so timezones ahead of UTC are not rejected
        validator: (d) => d.getTime() <= Date.now() + 24 * 60 * 60 * 1000,
        message: 'Report date cannot be in the future',
      },
    },
    studentName: text('Student name', 80),
    rollNumber: text('Roll number', 30),
    contactEmail: {
      ...text('Contact email', 120),
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address'],
    },
    status: {
      type: String,
      enum: { values: ['Open', 'Claimed', 'Returned'], message: 'Status must be Open, Claimed or Returned' },
      default: 'Open',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Item', itemSchema, 'items');
