const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/database');
const apiRoutes = require('./routes/api');

// Importa los modelos para la sincronización
const Skill = require('./models/Skill');
const Project = require('./models/Project');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/api', apiRoutes);

// Función para poblar la base de datos con datos ficticios si está vacía
const seedDatabase = async () => {
  const skillsCount = await Skill.count();
  if (skillsCount === 0) {
    console.log('Base de datos de Skills vacía, poblando con datos ficticios...');
    await Skill.bulkCreate([
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'React & React Native', level: 90 },
      { name: 'Node.js & Express', level: 85 },
      { name: 'SQL (PostgreSQL)', level: 75 },
      { name: 'HTML5 & CSS3', level: 98 },
    ]);
  }

  const projectsCount = await Project.count();
  if (projectsCount === 0) {
    console.log('Base de datos de Projects vacía, poblando con datos ficticios...');
    await Project.bulkCreate([
      {
        title: 'Clon de Red Social',
        description: 'Una aplicación web completa con perfiles de usuario, posts y comentarios en tiempo real.',
        imageUrl: 'https://images.unsplash.com/photo-1554189097-90d3b6012d45?q=80&w=800',
        projectUrl: 'https://github.com',
      },
      {
        title: 'E-commerce de Electrónica',
        description: 'Tienda online con carrito de compras, pasarela de pago simulada y panel de administrador.',
        imageUrl: 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?q=80&w=800',
        projectUrl: 'https://github.com',
      },
    ]);
  }
};

sequelize.sync().then(() => {
  console.log('Base de datos sincronizada');
  seedDatabase(); // Llama a la función de seeder
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
  });
}).catch(err => console.log('Error al sincronizar la base de datos:', err));