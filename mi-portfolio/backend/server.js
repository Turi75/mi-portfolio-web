const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/database');

// Importar rutas
const userRoutes = require('./routes/userRoutes');
const projectRoutes = require('./routes/projectRoutes');
const skillRoutes = require('./routes/skillRoutes'); // <-- LÍNEA AHORA ACTIVA

// Importar modelos para la sincronización
const User = require('./models/User');
const Skill = require('./models/Skill');
const Project = require('./models/Project');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Usar las nuevas rutas
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes); // <-- LÍNEA AHORA ACTIVA

// Función para poblar la base de datos (la dejamos como estaba, ya que no queremos sobreescribir)
const seedDatabase = async () => {
  // ... (la función seeder se mantiene igual que antes) ...
};

sequelize.sync({ alter: true }).then(() => { // Usamos { alter: true } para añadir la nueva tabla User sin borrar las existentes
  console.log('Base de datos sincronizada');
  // seedDatabase(); // Comentamos o quitamos el seeder si ya no queremos que se ejecute siempre
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
  });
}).catch(err => console.log('Error al sincronizar la base de datos:', err));