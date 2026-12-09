/**
 * @file        adoptionRequestModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Modèle d'accès aux données pour la table `adoption_requests`.
 */

const { pool } = require('../config/db');

// Requête de base : la demande avec le nom de son statut et de l'animal concerné
const REQUEST_SELECT_WITH_JOINS = `
  SELECT ar.id,
         ar.adopterName,
         ar.phone,
         ar.contactEmail,
         DATE_FORMAT(ar.requestDate, '%Y-%m-%d') AS requestDate,
         ar.request_statuses_id,
         rs.name AS requestStatusName,
         ar.animals_id,
         a.name AS animalName
  FROM adoption_requests ar
  JOIN request_statuses rs ON rs.id = ar.request_statuses_id
  JOIN animals a ON a.id = ar.animals_id`;

/**
 * Récupère toutes les demandes d'adoption.
 *
 * @async
 * @returns {Promise<Object[]>} Liste des demandes enrichie par jointure
 */
async function findAllAdoptionRequests() {
  const [rows] = await pool.execute(`${REQUEST_SELECT_WITH_JOINS} ORDER BY ar.id`);
  return rows;
}

/**
 * Récupère une demande d'adoption par son identifiant.
 *
 * @async
 * @param {number} id - Identifiant de la demande
 * @returns {Promise<Object|null>} La demande trouvée ou null
 */
async function findAdoptionRequestById(id) {
  const [rows] = await pool.execute(`${REQUEST_SELECT_WITH_JOINS} WHERE ar.id = ?`, [id]);
  return rows[0] || null;
}

/**
 * Enregistre une nouvelle demande d'adoption.
 *
 * @async
 * @param {Object} data - Données de la demande
 * @param {string} data.adopterName - Nom de l'adoptant
 * @param {string} data.phone - Téléphone de contact
 * @param {string} data.contactEmail - Email de contact
 * @param {string} data.requestDate - Date de la demande (YYYY-MM-DD)
 * @param {number} data.request_statuses_id - Statut de la demande
 * @param {number} data.animals_id - Animal concerné
 * @returns {Promise<Object>} La demande créée avec ses infos jointes
 */
async function createAdoptionRequest({
  adopterName,
  phone,
  contactEmail,
  requestDate,
  request_statuses_id,
  animals_id,
}) {
  const [result] = await pool.execute(
    `INSERT INTO adoption_requests
       (adopterName, phone, contactEmail, requestDate, request_statuses_id, animals_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [adopterName, phone, contactEmail, requestDate, request_statuses_id, animals_id]
  );
  return findAdoptionRequestById(result.insertId);
}

/**
 * Met à jour le statut d'une demande d'adoption.
 *
 * @async
 * @param {number} id - Identifiant de la demande
 * @param {number} requestStatusId - Nouveau statut
 * @returns {Promise<Object|null>} La demande mise à jour ou null si introuvable
 */
async function updateAdoptionRequestStatus(id, requestStatusId) {
  const [result] = await pool.execute(
    'UPDATE adoption_requests SET request_statuses_id = ? WHERE id = ?',
    [requestStatusId, id]
  );
  if (result.affectedRows === 0) return null;
  return findAdoptionRequestById(id);
}

/**
 * Supprime une demande d'adoption.
 *
 * @async
 * @param {number} id - Identifiant de la demande
 * @returns {Promise<boolean>} true si une demande a été supprimée
 */
async function deleteAdoptionRequest(id) {
  const [result] = await pool.execute('DELETE FROM adoption_requests WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = {
  findAllAdoptionRequests,
  findAdoptionRequestById,
  createAdoptionRequest,
  updateAdoptionRequestStatus,
  deleteAdoptionRequest,
};
