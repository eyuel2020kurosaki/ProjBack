/**
 * @file        speciesController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Contrôleur gérant la consultation et la création des espèces (/api/species).
 */

const speciesModel = require('../models/speciesModel');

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
 * Liste toutes les espèces.
 *
 * @route   GET /api/species
 * @access  Public
 */
async function getAllSpecies(req, res, next) {
  try {
    const species = await speciesModel.findAllSpecies();
    return res.status(200).json({ status: 'success', data: species });
  } catch (err) {
    return next(err);
  }
}

/**
 * Crée une nouvelle espèce.
 *
 * @route   POST /api/species
 * @access  Privé (token JWT)
 */
async function createSpecies(req, res, next) {
  try {
    const rawName = (req.body || {}).name;
    const name = typeof rawName === 'string' ? rawName.trim() : '';

    if (!name || name.length > 50) {
      return next(
        httpError(400, 'Le champ name est requis (chaîne non vide de 50 caractères maximum).')
      );
    }

    const species = await speciesModel.createSpecies(name);
    return res.status(201).json({
      status: 'success',
      message: 'Espèce créée avec succès.',
      data: species,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllSpecies,
  createSpecies,
};
