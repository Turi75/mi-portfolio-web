const express = require('express');
const router = express.Router();
const { getAllSkills, createSkill, updateSkill, deleteSkill } = require('../controllers/skillController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

// Ruta pública para OBTENER todas las habilidades
router.get('/', getAllSkills);

// Rutas protegidas que solo el ADMIN puede usar
router.post('/', protect, isAdmin, createSkill);
router.put('/:id', protect, isAdmin, updateSkill);
router.delete('/:id', protect, isAdmin, deleteSkill);

module.exports = router;