const Skill = require('../models/Skill');

// Obtener todas las habilidades (Público)
exports.getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.findAll({ order: [['level', 'DESC']] });
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las habilidades', error });
  }
};

// --- NUEVAS FUNCIONES PARA ADMIN ---

// Crear una nueva habilidad (Protegido)
exports.createSkill = async (req, res) => {
  try {
    const skill = await Skill.create(req.body);
    res.status(201).json(skill);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear la habilidad', error });
  }
};

// Actualizar una habilidad (Protegido)
exports.updateSkill = async (req, res) => {
  try {
    const skill = await Skill.findByPk(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Habilidad no encontrada' });
    }
    await skill.update(req.body);
    res.json(skill);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar la habilidad', error });
  }
};

// Borrar una habilidad (Protegido)
exports.deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findByPk(req.params.id);
    if (!skill) {
      return res.status(404).json({ message: 'Habilidad no encontrada' });
    }
    await skill.destroy();
    res.json({ message: 'Habilidad eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la habilidad', error });
  }
};