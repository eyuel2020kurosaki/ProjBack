/**
 * @file        requestStatusController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Contrôleur gérant le CRUD des statuts de demande d'adoption
 *              (/api/request-statuses).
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
 * Renvoie le détail d'un statut de demande ou 404.
 *
 * @route   GET /api/request-statuses/:id
 * @access  Public
 */
async function getRequestStatusById(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const requestStatus = await requestStatusModel.findRequestStatusById(id);
    if (!requestStatus) return next(httpError(404, `Statut de demande ${id} introuvable.`));

    return res.status(200).json({ status: 'success', data: requestStatus });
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
    const name = parseName((req.body || {}).name);
    if (!name) {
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

/**
 * Met à jour le nom d'un statut de demande.
 * Un nom déjà existant renvoie 409 (ER_DUP_ENTRY géré par errorHandler).
 *
 * @route   PUT /api/request-statuses/:id
 * @access  Privé (token JWT)
 */
async function updateRequestStatus(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const name = parseName((req.body || {}).name);
    if (!name) {
      return next(
        httpError(400, 'Le champ name est requis (chaîne non vide de 50 caractères maximum).')
      );
    }

    const updated = await requestStatusModel.updateRequestStatus(id, name);
    if (!updated) return next(httpError(404, `Statut de demande ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: 'Statut de demande mis à jour avec succès.',
      data: { id, name },
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Supprime un statut de demande.
 * Refuse la suppression (409) si le statut de demande est encore référencé.
 *
 * @route   DELETE /api/request-statuses/:id
 * @access  Privé (token JWT)
 */
async function deleteRequestStatus(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const deleted = await requestStatusModel.deleteRequestStatus(id);
    if (!deleted) return next(httpError(404, `Statut de demande ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: `Statut de demande ${id} supprimé avec succès.`,
    });
  } catch (err) {
    // Contrainte de clé étrangère : il est utilisé par des demandes d'adoption
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return next(
        httpError(
          409,
          "Impossible de supprimer ce statut de demande : il est utilisé par des demandes d'adoption."
        )
      );
    }
    return next(err);
  }
}

module.exports = {
  getAllRequestStatuses,
  getRequestStatusById,
  createRequestStatus,
  updateRequestStatus,
  deleteRequestStatus,
};
