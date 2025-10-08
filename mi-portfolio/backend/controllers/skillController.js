const Skill = require('../models/Skill');

exports.getAllSkills = async (req, res) => {
  try {
    const skills = await Skill.findAll({ order: [['level', 'DESC']] });
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las habilidades', error });
  }
};