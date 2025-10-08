const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Registrar un nuevo usuario
exports.register = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Verificar si el usuario ya existe
    let user = await User.findOne({ where: { email } });
    if (user) {
      return res.status(400).json({ message: 'El usuario ya existe' });
    }

    // Hashear la contraseña
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Verificar si es el primer usuario para asignarle el rol de admin
    const userCount = await User.count();
    const role = userCount === 0 ? 'admin' : 'visitor';

    // Crear el nuevo usuario
    user = await User.create({
      email,
      password: hashedPassword,
      role,
    });

    res.status(201).json({ message: 'Usuario registrado exitosamente', userId: user.id, role: user.role });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};

// Iniciar sesión
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Verificar si el usuario existe
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ message: 'Credenciales inválidas' });
    }

    // Comparar contraseñas
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Credenciales inválidas' });
    }

    // Crear y firmar el token JWT
    const payload = {
      user: {
        id: user.id,
        role: user.role,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '5h' }, // El token expira en 5 horas
      (err, token) => {
        if (err) throw err;
        res.json({ token, role: user.role, email: user.email });
      }
    );
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error });
  }
};