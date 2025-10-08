const express = require('express');
const router = express.Router();
const { getAllProjects, createProject, updateProject, deleteProject } = require('../controllers/projectController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

router.get('/', getAllProjects); // Ruta pública para ver
router.post('/', protect, isAdmin, createProject); // Ruta protegida para crear
router.put('/:id', protect, isAdmin, updateProject); // Ruta protegida para actualizar
router.delete('/:id', protect, isAdmin, deleteProject); // Ruta protegida para borrar

module.exports = router;