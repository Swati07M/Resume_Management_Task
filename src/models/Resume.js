const mongoose = require('mongoose');

const EducationSchema = new mongoose.Schema({
  institute: String,
  degree: String,
  fieldOfStudy: String,
  startDate: Date,
  endDate: Date,
  grade: String
}, { _id: false });

const ExperienceSchema = new mongoose.Schema({
  company: String,
  role: String,
  startDate: Date,
  endDate: Date,
  description: String
}, { _id: false });

const SkillSchema = new mongoose.Schema({
  name: String,
  level: { type: String, enum: ['Beginner','Intermediate','Advanced','Expert'], default: 'Intermediate' }
}, { _id: false });

const AchievementSchema = new mongoose.Schema({
  title: String,
  description: String,
  evidenceUrl: String,
  verified: { type: Boolean, default: false },
  verifierId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { _id: false });

const ResumeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  headline: String,
  summary: String,
  projects: [{ title: String, description: String, link: String, platform: String }],
  education: [EducationSchema],
  experience: [ExperienceSchema],
  skills: [SkillSchema],
  achievements: [AchievementSchema],
  visibility: { type: String, enum: ['private','public','unlisted'], default: 'private' },
  lastUpdated: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Resume', ResumeSchema);
