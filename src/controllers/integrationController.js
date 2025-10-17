const Resume = require('../models/Resume');
const User = require('../models/User');

exports.receive = async (req, res) => {
  const { email, source, data } = req.body;
  if (!email || !source || !data) return res.status(400).json({ message: 'email, source and data required' });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    let resume = await Resume.findOne({ user: user._id });
    if (!resume) resume = await Resume.create({ user: user._id });

    if (source.toLowerCase().includes('hack')) {
      resume.achievements.push({ title: data.title || 'Hackathon', description: data.description || '', evidenceUrl: data.link || '' });
    } else if (source.toLowerCase().includes('course')) {
      resume.education.push({ institute: data.platform || 'Online', degree: data.title, startDate: data.startDate, endDate: data.endDate });
    } else {
      resume.projects.push({ title: data.title, description: data.description, link: data.link, platform: source });
    }
    resume.lastUpdated = new Date();
    await resume.save();
    res.json({ message: 'Integration data added', resume });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
