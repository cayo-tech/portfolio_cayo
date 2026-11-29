const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

function gerarToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
}

// POST /api/users/register
async function register(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ erro: 'Envie nome, email e senha.' });
    }

    const jaExiste = await User.findOne({ where: { email } });
    if (jaExiste) {
      return res.status(409).json({ erro: 'Esse email já está cadastrado.' });
    }

    const senhaCriptografada = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: senhaCriptografada });

    return res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao cadastrar usuário.' });
  }
}

// POST /api/users/login
async function login(req, res) {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ erro: 'Email ou senha incorretos.' });
    }

    const senhaCorreta = await bcrypt.compare(password || '', user.password);
    if (!senhaCorreta) {
      return res.status(401).json({ erro: 'Email ou senha incorretos.' });
    }

    return res.json({
      user: { id: user.id, name: user.name, email: user.email },
      token: gerarToken(user.id),
    });
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao fazer login.' });
  }
}

// GET /api/users/me  (rota protegida)
async function profile(req, res) {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: ['id', 'name', 'email'],
    });

    if (!user) {
      return res.status(404).json({ erro: 'Usuário não encontrado.' });
    }

    return res.json(user);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao buscar usuário.' });
  }
}

module.exports = { register, login, profile };
