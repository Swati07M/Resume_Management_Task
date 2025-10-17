const Resume = require('../models/Resume');

exports.createOrUpdateResume = async (req, res) => {
  const userId = req.user._id;
  const payload = req.body;
  try {
    let resume = await Resume.findOne({ user: userId });
    if (resume) {
      Object.assign(resume, payload);
      resume.lastUpdated = new Date();
      await resume.save();
      return res.json(resume);
    }
    resume = await Resume.create({ user: userId, ...payload });
    res.status(201).json(resume);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMyResume = async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user._id }).populate('user', 'name email');
    if (!resume) return res.status(404).json({ message: 'Resume not found' });
    res.json(resume);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id).populate('user', 'name email');
    if (!resume) return res.status(404).json({ message: 'Resume not found' });
    if (resume.visibility === 'private' && (!req.user || req.user._id.toString() !== resume.user._id.toString())) {
      return res.status(403).json({ message: 'This resume is private' });
    }
    res.json(resume);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteMyResume = async (req, res) => {
  try {
    const result = await Resume.deleteOne({ user: req.user._id });
    res.json({ deletedCount: result.deletedCount });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
