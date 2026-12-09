/**
 * @file        roleController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Contrôleur gérant la consultation et la création des rôles (/api/roles).
 */

const roleModel = require('../models/roleModel');

/**
 * Crée une erreur HTTP transmise au middleware errorHandler.
 *
 * @param {number} status - Code HTTP
 * @param {string} message - Message renvoyé au client
 * @returns {Error} Erreur avec la propriété `status`
 */
function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

/**
 * Liste tous les rôles.
 *
 * @route   GET /api/roles
 * @access  Privé (token JWT)
 */
async function getAllRoles(req, res, next) {
  try {
    const roles = await roleModel.findAllRoles();
    return res.status(200).json({ status: 'success', data: roles });
  } catch (err) {
    return next(err);
  }
}

/**
 * Crée un nouveau rôle.
 *
 * @route   POST /api/roles
 * @access  Privé (token JWT)
 */
async function createRole(req, res, next) {
  try {
    const rawName = (req.body || {}).name;
    const name = typeof rawName === 'string' ? rawName.trim() : '';

    if (!name || name.length > 50) {
      return next(
        httpError(400, 'Le champ name est requis (chaîne non vide de 50 caractères maximum).')
      );
    }

    const role = await roleModel.createRole(name);
    return res.status(201).json({
      status: 'success',
      message: 'Rôle créé avec succès.',
      data: role,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllRoles,
  createRole,
};
