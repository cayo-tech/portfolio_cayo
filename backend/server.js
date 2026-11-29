require('dotenv').config();

const path = require('path');
const express = require('express');
const routes = require('./src/routes/routes');
const { connectDatabase } = require('./src/database/connection');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// O site (HTML, CSS, JS e imagens) fica na pasta "frontend"
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Rotas da API, todas começam com /api
app.use('/api', routes);

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
  });
});
