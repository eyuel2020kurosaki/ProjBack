/**
 * @file        adoptionRequestController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Contrôleur gérant les demandes d'adoption (/api/adoption-requests) :
 *              dépôt public d'une demande, consultation, changement de statut et suppression.
 */

const adoptionRequestModel = require('../models/adoptionRequestModel');
const requestStatusModel = require('../models/requestStatusModel');
const animalModel = require('../models/animalModel');

// Formats acceptés
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Chiffres, espaces, points, tirets, parenthèses, avec un « + » optionnel au début
const PHONE_REGEX = /^\+?[0-9 .()-]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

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
 * Vérifie qu'une chaîne YYYY-MM-DD correspond à une date réelle (ex. refuse 2026-02-30).
 *
 * @param {string} dateStr - Date à vérifier
 * @returns {boolean} true si la date existe
 */
function isRealDate(dateStr) {
  if (!DATE_REGEX.test(dateStr)) return false;
  const date = new Date(`${dateStr}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === dateStr;
}

/**
 * Valide les champs d'une nouvelle demande d'adoption reçus dans req.body.
 *
 * @param {Object} body - Corps de la requête
 * @returns {{data?: Object, error?: string}} Données normalisées ou message d'erreur
 */
function validateAdoptionRequestPayload(body) {
  const { adopterName, phone, contactEmail, requestDate, animals_id } = body || {};

  const name = typeof adopterName === 'string' ? adopterName.trim() : '';
  if (!name || name.length > 150) {
    return { error: 'Le champ adopterName est requis (chaîne non vide de 150 caractères maximum).' };
  }

  const phoneStr = typeof phone === 'string' ? phone.trim() : '';
  const phoneDigits = phoneStr.replace(/\D/g, '');
  if (
    !PHONE_REGEX.test(phoneStr) ||
    phoneDigits.length < 8 ||
    phoneDigits.length > 15 ||
    phoneStr.length > 45
  ) {
    return { error: 'Le champ phone est requis et doit être un numéro valide (8 à 15 chiffres).' };
  }

  const email = typeof contactEmail === 'string' ? contactEmail.trim().toLowerCase() : '';
  if (!EMAIL_REGEX.test(email) || email.length > 255) {
    return { error: 'Le champ contactEmail est requis et doit être une adresse email valide.' };
  }

  const dateStr = typeof requestDate === 'string' ? requestDate.trim() : '';
  if (!isRealDate(dateStr)) {
    return { error: 'Le champ requestDate est requis au format YYYY-MM-DD (date existante).' };
  }

  const animalId = parsePositiveInt(animals_id);
  if (!animalId) {
    return { error: 'Le champ animals_id est requis et doit être un entier positif.' };
  }

  return {
    data: {
      adopterName: name,
      phone: phoneStr,
      contactEmail: email,
      requestDate: dateStr,
      animals_id: animalId,
    },
  };
}

/**
 * Liste toutes les demandes d'adoption.
 *
 * @route   GET /api/adoption-requests
 * @access  Privé (token JWT)
 */
async function getAllAdoptionRequests(req, res, next) {
  try {
    const requests = await adoptionRequestModel.findAllAdoptionRequests();
    return res.status(200).json({ status: 'success', data: requests });
  } catch (err) {
    return next(err);
  }
}

/**
 * Renvoie le détail d'une demande d'adoption ou 404.
 *
 * @route   GET /api/adoption-requests/:id
 * @access  Privé (token JWT)
 */
async function getAdoptionRequestById(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const request = await adoptionRequestModel.findAdoptionRequestById(id);
    if (!request) return next(httpError(404, `Demande d'adoption ${id} introuvable.`));

    return res.status(200).json({ status: 'success', data: request });
  } catch (err) {
    return next(err);
  }
}

/**
 * Dépose une nouvelle demande d'adoption.
 * Le statut est attribué automatiquement (statut par défaut, ex. « En attente »).
 *
 * @route   POST /api/adoption-requests
 * @access  Public
 */
async function createAdoptionRequest(req, res, next) {
  try {
    const { data, error } = validateAdoptionRequestPayload(req.body);
    if (error) return next(httpError(400, error));

    // Vérifie que l'animal demandé existe
    const animal = await animalModel.findAnimalById(data.animals_id);
    if (!animal) return next(httpError(400, `Animal ${data.animals_id} (animals_id) introuvable.`));

    // Statut initial attribué par le serveur, pas par le demandeur
    const defaultStatus = await requestStatusModel.findDefaultRequestStatus();
    if (!defaultStatus) {
      return next(
        httpError(
          409,
          "Aucun statut de demande n'existe : créez-en un via POST /api/request-statuses."
        )
      );
    }

    const request = await adoptionRequestModel.createAdoptionRequest({
      ...data,
      request_statuses_id: defaultStatus.id,
    });

    return res.status(201).json({
      status: 'success',
      message: "Demande d'adoption enregistrée avec succès.",
      data: request,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Met à jour le statut d'une demande d'adoption.
 *
 * @route   PUT /api/adoption-requests/:id
 * @access  Privé (token JWT)
 */
async function updateAdoptionRequest(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const statusId = parsePositiveInt((req.body || {}).request_statuses_id);
    if (!statusId) {
      return next(
        httpError(400, 'Le champ request_statuses_id est requis et doit être un entier positif.')
      );
    }

    const requestStatus = await requestStatusModel.findRequestStatusById(statusId);
    if (!requestStatus) {
      return next(httpError(400, `Statut de demande ${statusId} (request_statuses_id) introuvable.`));
    }

    const updated = await adoptionRequestModel.updateAdoptionRequestStatus(id, statusId);
    if (!updated) return next(httpError(404, `Demande d'adoption ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: "Statut de la demande d'adoption mis à jour avec succès.",
      data: updated,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Supprime une demande d'adoption.
 *
 * @route   DELETE /api/adoption-requests/:id
 * @access  Privé (token JWT)
 */
async function deleteAdoptionRequest(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const deleted = await adoptionRequestModel.deleteAdoptionRequest(id);
    if (!deleted) return next(httpError(404, `Demande d'adoption ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: `Demande d'adoption ${id} supprimée avec succès.`,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  getAllAdoptionRequests,
  getAdoptionRequestById,
  createAdoptionRequest,
  updateAdoptionRequest,
  deleteAdoptionRequest,
};
