const express = require('express');
const Feedback = require('../models/Feedback');
const User = require('../models/User');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Create feedback (students only)
router.post('/', auth, authorize('student'), async (req, res) => {
  try {
    const { teacherId, subject, rating, comment, category } = req.body;

    // Verify teacher exists and teaches the subject
    const teacher = await User.findById(teacherId);
    if (!teacher || teacher.role !== 'teacher') {
      return res.status(404).json({ error: 'Teacher not found' });
    }

    const feedback = new Feedback({
      student: req.user._id,
      teacher: teacherId,
      subject,
      rating,
      comment,
      category
    });

    await feedback.save();
    await feedback.populate('teacher', 'name subject');
    
    res.status(201).json(feedback);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all feedbacks (admin only)
router.get('/all', auth, authorize('admin'), async (req, res) => {
  try {
    const feedbacks = await Feedback.find()
      .populate('student', 'name rollNumber class')
      .populate('teacher', 'name subject')
      .sort({ createdAt: -1 });
    
    res.json(feedbacks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get teacher's feedbacks (teachers only)
router.get('/teacher', auth, authorize('teacher'), async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ teacher: req.user._id })
      .populate('student', 'name rollNumber class')
      .sort({ createdAt: -1 });
    
    res.json(feedbacks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get student's feedbacks (students only)
router.get('/student', auth, authorize('student'), async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ student: req.user._id })
      .populate('teacher', 'name subject')
      .sort({ createdAt: -1 });
    
    res.json(feedbacks);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all teachers (for students to give feedback)
router.get('/teachers', auth, authorize('student'), async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher' })
      .select('name subject');
    
    res.json(teachers);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get feedback statistics (for teachers and admin)
router.get('/stats', auth, authorize('teacher', 'admin'), async (req, res) => {
  try {
    const query = req.user.role === 'teacher' 
      ? { teacher: req.user._id }
      : {};

    const feedbacks = await Feedback.find(query);
    
    const stats = {
      total: feedbacks.length,
      averageRating: feedbacks.length > 0 
        ? (feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(2)
        : 0,
      ratingDistribution: {
        5: feedbacks.filter(f => f.rating === 5).length,
        4: feedbacks.filter(f => f.rating === 4).length,
        3: feedbacks.filter(f => f.rating === 3).length,
        2: feedbacks.filter(f => f.rating === 2).length,
        1: feedbacks.filter(f => f.rating === 1).length
      }
    };
    
    res.json(stats);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;