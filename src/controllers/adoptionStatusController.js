/**
 * @file        adoptionStatusController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Contrôleur gérant la consultation et la création des statuts d'adoption (/api/adoption-statuses).
 */

const adoptionStatusModel = require('../models/adoptionStatusModel');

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
 * Liste tous les statuts d'adoption.
 *
 * @route   GET /api/adoption-statuses
 * @access  Public
 */
async function getAllAdoptionStatuses(req, res, next) {
  try {
    const statuses = await adoptionStatusModel.findAllAdoptionStatuses();
    return res.status(200).json({ status: 'success', data: statuses });
  } catch (err) {
    return next(err);
  }
}

/**
 * Crée un nouveau statut d'adoption.
 *
 * @route   POST /api/adoption-statuses
 * @access  Privé (token JWT)
 */
async function createAdoptionStatus(req, res, next) {
  try {
    const rawName = (req.body || {}).name;
    const name = typeof rawName === 'string' ? rawName.trim() : '';

    if (!name || name.length > 50) {
      return next(
        httpError(400, 'Le champ name est requis (chaîne non vide de 50 caractères maximum).')
      );
    }

    const adoptionStatus = await adoptionStatusModel.createAdoptionStatus(name);
    return res.status(201).json({
      status: 'success',
      message: "Statut d'adoption créé avec succès.",
      data: adoptionStatus,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllAdoptionStatuses,
  createAdoptionStatus,
};
