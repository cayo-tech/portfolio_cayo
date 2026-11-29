const path = require('path');
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', '..', process.env.DB_FILE || 'database.sqlite'),
  logging: false,
});

async function connectDatabase() {
  try {
    await sequelize.authenticate();
    // Cria as tabelas automaticamente se ainda não existirem
    await sequelize.sync();
    console.log('Banco de dados conectado.');
  } catch (error) {
    console.error('Erro ao conectar no banco de dados:', error.message);
    process.exit(1);
  }
}

module.exports = { sequelize, connectDatabase };
