const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');
const { protect } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/roles');

router.post('/me', protect, resumeController.createOrUpdateResume);
router.get('/me', protect, resumeController.getMyResume);
router.delete('/me', protect, resumeController.deleteMyResume);
router.get('/:id', resumeController.getResumeById);

module.exports = router;
