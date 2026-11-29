const express = require('express');
const auth = require('../middlewares/auth');
const userController = require('../controllers/userController');

const router = express.Router();

// Teste rápido: abra http://localhost:3000/api/status
router.get('/status', (req, res) => {
  res.json({ ok: true });
});

// Rotas públicas
router.post('/users/register', userController.register);
router.post('/users/login', userController.login);

// Rota protegida (precisa de token)
router.get('/users/me', auth, userController.profile);

module.exports = router;
