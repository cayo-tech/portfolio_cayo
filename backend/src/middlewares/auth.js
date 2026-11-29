const jwt = require('jsonwebtoken');

// Protege rotas: só passa quem enviar um token válido
// Cabeçalho esperado: Authorization: Bearer SEU_TOKEN
function auth(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ erro: 'Token não enviado.' });
  }

  const token = header.split(' ')[1];

  try {
    const dados = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = dados.id;
    next();
  } catch (error) {
    return res.status(401).json({ erro: 'Token inválido ou expirado.' });
  }
}

module.exports = auth;
