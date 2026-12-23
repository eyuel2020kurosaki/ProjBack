/**
 * @file        speciesController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Contrôleur gérant le CRUD des espèces (/api/species).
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
 * Valide et convertit un identifiant entier strictement positif.
 *
 * @param {*} value - Valeur à convertir
 * @returns {number|null} L'entier positif ou null
 */
function parsePositiveInt(value) {
  if (value === undefined || value === null || value === '') return null;
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : null;
}

/**
 * Valide le champ name (chaîne non vide de 50 caractères maximum).
 *
 * @param {*} value - Valeur reçue dans le body
 * @returns {string|null} Le nom sans espaces superflus, ou null s'il est invalide
 */
function parseName(value) {
  const name = typeof value === 'string' ? value.trim() : '';
  return name && name.length <= 50 ? name : null;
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
 * Renvoie le détail d'une espèce ou 404.
 *
 * @route   GET /api/species/:id
 * @access  Public
 */
async function getSpeciesById(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const species = await speciesModel.findSpeciesById(id);
    if (!species) return next(httpError(404, `Espèce ${id} introuvable.`));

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
    const name = parseName((req.body || {}).name);
    if (!name) {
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

/**
 * Met à jour le nom d'une espèce.
 * Un nom déjà existant renvoie 409 (ER_DUP_ENTRY géré par errorHandler).
 *
 * @route   PUT /api/species/:id
 * @access  Privé (token JWT)
 */
async function updateSpecies(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const name = parseName((req.body || {}).name);
    if (!name) {
      return next(
        httpError(400, 'Le champ name est requis (chaîne non vide de 50 caractères maximum).')
      );
    }

    const updated = await speciesModel.updateSpecies(id, name);
    if (!updated) return next(httpError(404, `Espèce ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: 'Espèce mise à jour avec succès.',
      data: { id, name },
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Supprime une espèce.
 * Refuse la suppression (409) si l'espèce est encore référencée.
 *
 * @route   DELETE /api/species/:id
 * @access  Privé (token JWT)
 */
async function deleteSpecies(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const deleted = await speciesModel.deleteSpecies(id);
    if (!deleted) return next(httpError(404, `Espèce ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: `Espèce ${id} supprimée avec succès.`,
    });
  } catch (err) {
    // Contrainte de clé étrangère : elle est utilisée par des animaux
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return next(
        httpError(
          409,
          'Impossible de supprimer cette espèce : elle est utilisée par des animaux.'
        )
      );
    }
    return next(err);
  }
}

module.exports = {
  getAllSpecies,
  getSpeciesById,
  createSpecies,
  updateSpecies,
  deleteSpecies,
};
