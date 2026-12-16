/**
 * @file        errorHandler.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     03.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Middlewares de gestion centralisée des erreurs HTTP :
 *              route inconnue (404) et gestionnaire d'erreurs global
 *              renvoyant toujours une réponse JSON normalisée.
 */

/**
 * Middleware appelé lorsqu'aucune route ne correspond à la requête.
 * Doit être branché APRÈS toutes les routes de l'API.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
function notFound(req, res) {
  res.status(404).json({
    status: 'error',
    message: `Route introuvable : ${req.method} ${req.originalUrl}`,
  });
}

/**
 * Gestionnaire d'erreurs global (signature à 4 paramètres reconnue par Express).
 * Détermine le code HTTP adapté selon le type d'erreur :
 *  - 400 : JSON mal formé, erreur de validation ou clé étrangère inexistante (ER_NO_REFERENCED_ROW_2)
 *  - 401 : non authentifié
 *  - 404 : ressource inexistante
 *  - 409 : doublon sur une clé unique MySQL (ER_DUP_ENTRY)
 *          ou suppression d'une ressource encore référencée (ER_ROW_IS_REFERENCED_2)
 *  - 500 : toute autre erreur (message générique, détails seulement dans la console)
 *
 * Utilisation depuis un contrôleur :
 *   const err = new Error('Animal introuvable.');
 *   err.status = 404;
 *   return next(err);
 *
 * @param {Error & {status?: number, code?: string, type?: string}} err
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  let status = 500;
  let message = 'Erreur interne du serveur.';

  if (err.type === 'entity.parse.failed') {
    // Corps de requête JSON invalide (erreur levée par express.json())
    status = 400;
    message = 'Corps de la requête invalide : JSON mal formé.';
  } else if (err.code === 'ER_DUP_ENTRY') {
    // Violation d'une contrainte d'unicité MySQL
    status = 409;
    message = 'Conflit : cette ressource existe déjà (valeur unique en double).';
  } else if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    // Insertion ou modification avec une clé étrangère inexistante
    status = 400;
    message = 'Référence invalide : une ressource liée est introuvable.';
  } else if (err.code === 'ER_ROW_IS_REFERENCED_2') {
    // Suppression d'un parent encore référencé par une autre table
    status = 409;
    message = "Suppression impossible : cette ressource est utilisée par d'autres données.";
  } else if (err.status >= 400 && err.status < 500) {
    // Erreur "client" levée volontairement (400, 401, 404, ...)
    status = err.status;
    message = err.message || message;
  }

  // Les erreurs 500 sont journalisées côté serveur, sans exposer les détails au client
  if (status === 500) {
    console.error(err);
  }

  res.status(status).json({
    status: 'error',
    message,
  });
}

module.exports = { notFound, errorHandler };
