/**
 * @file        roleController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Contrôleur gérant le CRUD des rôles (/api/roles).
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
 * Renvoie le détail d'un rôle ou 404.
 *
 * @route   GET /api/roles/:id
 * @access  Privé (token JWT)
 */
async function getRoleById(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const role = await roleModel.findRoleById(id);
    if (!role) return next(httpError(404, `Rôle ${id} introuvable.`));

    return res.status(200).json({ status: 'success', data: role });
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
    const name = parseName((req.body || {}).name);
    if (!name) {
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

/**
 * Met à jour le nom d'un rôle.
 * Un nom déjà existant renvoie 409 (ER_DUP_ENTRY géré par errorHandler).
 *
 * @route   PUT /api/roles/:id
 * @access  Privé (token JWT)
 */
async function updateRole(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const name = parseName((req.body || {}).name);
    if (!name) {
      return next(
        httpError(400, 'Le champ name est requis (chaîne non vide de 50 caractères maximum).')
      );
    }

    const updated = await roleModel.updateRole(id, name);
    if (!updated) return next(httpError(404, `Rôle ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: 'Rôle mis à jour avec succès.',
      data: { id, name },
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Supprime un rôle.
 * Refuse la suppression (409) si le rôle est encore référencé.
 *
 * @route   DELETE /api/roles/:id
 * @access  Privé (token JWT)
 */
async function deleteRole(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const deleted = await roleModel.deleteRole(id);
    if (!deleted) return next(httpError(404, `Rôle ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: `Rôle ${id} supprimé avec succès.`,
    });
  } catch (err) {
    // Contrainte de clé étrangère : il est attribué à des membres du personnel
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return next(
        httpError(
          409,
          'Impossible de supprimer ce rôle : il est attribué à des membres du personnel.'
        )
      );
    }
    return next(err);
  }
}

module.exports = {
  getAllRoles,
  getRoleById,
  createRole,
  updateRole,
  deleteRole,
};
