/**
 * @file        requestStatusController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Contrôleur gérant la consultation et la création des statuts
 *              de demande d'adoption (/api/request-statuses).
 */

const requestStatusModel = require('../models/requestStatusModel');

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
 * Liste tous les statuts de demande.
 *
 * @route   GET /api/request-statuses
 * @access  Public
 */
async function getAllRequestStatuses(req, res, next) {
  try {
    const statuses = await requestStatusModel.findAllRequestStatuses();
    return res.status(200).json({ status: 'success', data: statuses });
  } catch (err) {
    return next(err);
  }
}

/**
 * Crée un nouveau statut de demande.
 * Un nom déjà existant renvoie 409 (ER_DUP_ENTRY géré par errorHandler).
 *
 * @route   POST /api/request-statuses
 * @access  Privé (token JWT)
 */
async function createRequestStatus(req, res, next) {
  try {
    const rawName = (req.body || {}).name;
    const name = typeof rawName === 'string' ? rawName.trim() : '';

    if (!name || name.length > 50) {
      return next(
        httpError(400, 'Le champ name est requis (chaîne non vide de 50 caractères maximum).')
      );
    }

    const requestStatus = await requestStatusModel.createRequestStatus(name);
    return res.status(201).json({
      status: 'success',
      message: 'Statut de demande créé avec succès.',
      data: requestStatus,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllRequestStatuses,
  createRequestStatus,
};
