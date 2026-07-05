const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [120, 'Title must be under 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [5000, 'Description must be under 5000 characters'],
    },
    category: {
      type: String,
      trim: true,
      default: 'General',
      maxlength: [40, 'Category must be under 40 characters'],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
  },
  { timestamps: true } // createdAt / updatedAt
);

// Speeds up the live-search query across title/description/category
noteSchema.index({ title: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Note', noteSchema);
