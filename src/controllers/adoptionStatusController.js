/**
 * @file        adoptionStatusController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Contrôleur gérant le CRUD des statuts d'adoption (/api/adoption-statuses).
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
 * Renvoie le détail d'un statut d'adoption ou 404.
 *
 * @route   GET /api/adoption-statuses/:id
 * @access  Public
 */
async function getAdoptionStatusById(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const adoptionStatus = await adoptionStatusModel.findAdoptionStatusById(id);
    if (!adoptionStatus) return next(httpError(404, `Statut d'adoption ${id} introuvable.`));

    return res.status(200).json({ status: 'success', data: adoptionStatus });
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
    const name = parseName((req.body || {}).name);
    if (!name) {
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

/**
 * Met à jour le nom d'un statut d'adoption.
 * Un nom déjà existant renvoie 409 (ER_DUP_ENTRY géré par errorHandler).
 *
 * @route   PUT /api/adoption-statuses/:id
 * @access  Privé (token JWT)
 */
async function updateAdoptionStatus(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const name = parseName((req.body || {}).name);
    if (!name) {
      return next(
        httpError(400, 'Le champ name est requis (chaîne non vide de 50 caractères maximum).')
      );
    }

    const updated = await adoptionStatusModel.updateAdoptionStatus(id, name);
    if (!updated) return next(httpError(404, `Statut d'adoption ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: "Statut d'adoption mis à jour avec succès.",
      data: { id, name },
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Supprime un statut d'adoption.
 * Refuse la suppression (409) si le statut d'adoption est encore référencé.
 *
 * @route   DELETE /api/adoption-statuses/:id
 * @access  Privé (token JWT)
 */
async function deleteAdoptionStatus(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const deleted = await adoptionStatusModel.deleteAdoptionStatus(id);
    if (!deleted) return next(httpError(404, `Statut d'adoption ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: `Statut d'adoption ${id} supprimé avec succès.`,
    });
  } catch (err) {
    // Contrainte de clé étrangère : il est utilisé par des animaux
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return next(
        httpError(
          409,
          "Impossible de supprimer ce statut d'adoption : il est utilisé par des animaux."
        )
      );
    }
    return next(err);
  }
}

module.exports = {
  getAllAdoptionStatuses,
  getAdoptionStatusById,
  createAdoptionStatus,
  updateAdoptionStatus,
  deleteAdoptionStatus,
};
