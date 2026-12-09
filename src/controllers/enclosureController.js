/**
 * @file        enclosureController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Contrôleur gérant le CRUD des enclos du refuge (/api/enclosures).
 */

const enclosureModel = require('../models/enclosureModel');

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
 * Valide et convertit l'identifiant passé dans l'URL.
 *
 * @param {string} value - Valeur de req.params.id
 * @returns {number|null} L'identifiant entier positif, ou null s'il est invalide
 */
function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

/**
 * Valide le champ maxCapacity (entier strictement positif).
 *
 * @param {*} value - Valeur reçue dans le body
 * @returns {number|null} La capacité valide, ou null si invalide
 */
function parseMaxCapacity(value) {
  if (value === undefined || value === null || value === '') return null;
  const capacity = Number(value);
  return Number.isInteger(capacity) && capacity > 0 ? capacity : null;
}

/**
 * Liste tous les enclos.
 *
 * @route   GET /api/enclosures
 * @access  Public
 */
async function getAllEnclosures(req, res, next) {
  try {
    const enclosures = await enclosureModel.findAllEnclosures();
    return res.status(200).json({ status: 'success', data: enclosures });
  } catch (err) {
    return next(err);
  }
}

/**
 * Renvoie le détail d'un enclos ou 404 s'il n'existe pas.
 *
 * @route   GET /api/enclosures/:id
 * @access  Public
 */
async function getEnclosureById(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const enclosure = await enclosureModel.findEnclosureById(id);
    if (!enclosure) return next(httpError(404, `Enclos ${id} introuvable.`));

    return res.status(200).json({ status: 'success', data: enclosure });
  } catch (err) {
    return next(err);
  }
}

/**
 * Crée un nouvel enclos.
 *
 * @route   POST /api/enclosures
 * @access  Privé (token JWT)
 */
async function createEnclosure(req, res, next) {
  try {
    const maxCapacity = parseMaxCapacity((req.body || {}).maxCapacity);
    if (!maxCapacity) {
      return next(httpError(400, 'Le champ maxCapacity est requis et doit être un entier > 0.'));
    }

    const enclosure = await enclosureModel.createEnclosure(maxCapacity);
    return res.status(201).json({
      status: 'success',
      message: 'Enclos créé avec succès.',
      data: enclosure,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Met à jour la capacité maximale d'un enclos.
 *
 * @route   PUT /api/enclosures/:id
 * @access  Privé (token JWT)
 */
async function updateEnclosure(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const maxCapacity = parseMaxCapacity((req.body || {}).maxCapacity);
    if (!maxCapacity) {
      return next(httpError(400, 'Le champ maxCapacity est requis et doit être un entier > 0.'));
    }

    const updated = await enclosureModel.updateEnclosure(id, maxCapacity);
    if (!updated) return next(httpError(404, `Enclos ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: 'Enclos mis à jour avec succès.',
      data: { id, maxCapacity },
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Supprime un enclos.
 * Refuse la suppression (409) si des animaux y sont encore rattachés.
 *
 * @route   DELETE /api/enclosures/:id
 * @access  Privé (token JWT)
 */
async function deleteEnclosure(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const deleted = await enclosureModel.deleteEnclosure(id);
    if (!deleted) return next(httpError(404, `Enclos ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: `Enclos ${id} supprimé avec succès.`,
    });
  } catch (err) {
    // Contrainte de clé étrangère : des animaux occupent encore cet enclos
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return next(
        httpError(409, 'Impossible de supprimer cet enclos : il contient encore des animaux.')
      );
    }
    return next(err);
  }
}

module.exports = {
  getAllEnclosures,
  getEnclosureById,
  createEnclosure,
  updateEnclosure,
  deleteEnclosure,
};
