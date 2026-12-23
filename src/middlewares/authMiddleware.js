/**
 * @file        authMiddleware.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     25.11.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Middleware Express vérifiant le token JWT envoyé dans le header
 *              `Authorization: Bearer <token>` pour sécuriser les routes privées.
 */

const jwt = require('jsonwebtoken');

/**
 * Vérifie la présence, la signature et la date d'expiration du token JWT.
 * Si le token est valide, le payload décodé (`{ id, email, roles_id }`) est attaché à `req.user`.
 * Sinon, renvoie immédiatement une réponse JSON `401 Unauthorized`.
 *
 * @param {import('express').Request} req - Requête HTTP entrante
 * @param {import('express').Response} res - Réponse HTTP Express
 * @param {import('express').NextFunction} next - Fonction de passage au middleware suivant
 * @returns {void|import('express').Response}
 */
function authMiddleware(req, res, next) {
  // 1. Vérification de la présence et du préfixe "Bearer " dans le header Authorization
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      status: 'error',
      message: 'Token manquant ou format Authorization: Bearer invalide.',
    });
  }

  // 2. Extraction du jeton situé après "Bearer "
  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({
      status: 'error',
      message: 'Token manquant.',
    });
  }

  // 3. Vérification de la clé secrète serveur avant décodage
  if (!process.env.JWT_SECRET) {
    return res.status(500).json({
      status: 'error',
      message: 'Configuration serveur invalide : JWT_SECRET manquant.',
    });
  }

  // 4. Vérification cryptographique de la signature et de l'expiration du JWT
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (err) {
    const message =
      err.name === 'TokenExpiredError'
        ? 'Token expiré.'
        : 'Token invalide.';

    return res.status(401).json({
      status: 'error',
      message,
    });
  }
}

module.exports = authMiddleware;
