/**
 * @file        staffController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Contrôleur gérant l'administration du personnel (/api/staff).
 */

const bcrypt = require('bcrypt');
const staffModel = require('../models/staffModel');

const SALT_ROUNDS = 10;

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
 * Liste tous les membres du personnel (sans mot de passe).
 *
 * @route   GET /api/staff
 * @access  Privé (token JWT)
 */
async function getAllStaff(req, res, next) {
  try {
    const staff = await staffModel.findAllStaff();
    return res.status(200).json({ status: 'success', data: staff });
  } catch (err) {
    return next(err);
  }
}

/**
 * Renvoie le détail d'un membre du personnel (sans mot de passe).
 *
 * @route   GET /api/staff/:id
 * @access  Privé (token JWT)
 */
async function getStaffById(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const member = await staffModel.findStaffById(id);
    if (!member) return next(httpError(404, `Membre du personnel ${id} introuvable.`));

    return res.status(200).json({ status: 'success', data: member });
  } catch (err) {
    return next(err);
  }
}

/**
 * Met à jour un membre du personnel (re-hashe le mot de passe s'il est modifié).
 *
 * @route   PUT /api/staff/:id
 * @access  Privé (token JWT)
 */
async function updateStaff(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const { lastname, firstname, email, password, roles_id } = req.body || {};

    const trimmedLastname = typeof lastname === 'string' ? lastname.trim() : '';
    const trimmedFirstname = typeof firstname === 'string' ? firstname.trim() : '';
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    const roleId = parsePositiveInt(roles_id);

    if (!trimmedLastname || !trimmedFirstname || !normalizedEmail || !roleId) {
      return next(
        httpError(
          400,
          'Champs requis invalides ou manquants : lastname, firstname, email, roles_id.'
        )
      );
    }

    const existingMember = await staffModel.findStaffById(id);
    if (!existingMember) return next(httpError(404, `Membre du personnel ${id} introuvable.`));

    const emailOwner = await staffModel.findStaffByEmail(normalizedEmail);
    if (emailOwner && emailOwner.id !== id) {
      return next(httpError(409, 'Cette adresse email est déjà utilisée.'));
    }

    const validRole = await staffModel.roleExists(roleId);
    if (!validRole) {
      return next(httpError(400, 'Le rôle spécifié (roles_id) est introuvable.'));
    }

    let passwordHash = null;
    if (password !== undefined && password !== null && String(password).trim() !== '') {
      passwordHash = await bcrypt.hash(String(password), SALT_ROUNDS);
    }

    const updatedMember = await staffModel.updateStaff(id, {
      lastname: trimmedLastname,
      firstname: trimmedFirstname,
      email: normalizedEmail,
      passwordHash,
      roles_id: roleId,
    });

    return res.status(200).json({
      status: 'success',
      message: 'Membre du personnel mis à jour avec succès.',
      data: updatedMember,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Supprime un membre du personnel.
 *
 * @route   DELETE /api/staff/:id
 * @access  Privé (token JWT)
 */
async function deleteStaff(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const deleted = await staffModel.deleteStaff(id);
    if (!deleted) return next(httpError(404, `Membre du personnel ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: `Membre du personnel ${id} supprimé avec succès.`,
    });
  } catch (err) {
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return next(
        httpError(
          409,
          'Impossible de supprimer ce membre du personnel : il est référencé par d’autres données.'
        )
      );
    }
    return next(err);
  }
}

module.exports = {
  getAllStaff,
  getStaffById,
  updateStaff,
  deleteStaff,
};
