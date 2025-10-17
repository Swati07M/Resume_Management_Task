const express = require('express');
const router = express.Router();
const integrationController = require('../controllers/integrationController');

router.post('/receive', integrationController.receive);

module.exports = router;
