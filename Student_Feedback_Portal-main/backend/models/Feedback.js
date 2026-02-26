const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    enum: ['teaching_quality', 'communication', 'course_content', 'overall'],
    default: 'overall'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Feedback', feedbackSchema);