const { Sequelize } = require('sequelize');
require('dotenv').config();

// Esta variable determina si estamos en producción o no.
// Render.com configura NODE_ENV a 'production' automáticamente.
const isProduction = process.env.NODE_ENV === 'production';

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  protocol: 'postgres',
  // Solo aplicamos las opciones de SSL si estamos en producción
  dialectOptions: isProduction 
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      }
    : {}, // En local, las opciones estarán vacías
});

module.exports = sequelize;