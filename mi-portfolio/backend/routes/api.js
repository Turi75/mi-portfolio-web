const express = require('express');
const router = express.Router();

const skillController = require('../controllers/skillController');
const projectController = require('../controllers/projectController');

router.get('/skills', skillController.getAllSkills);
router.get('/projects', projectController.getAllProjects);

module.exports = router;