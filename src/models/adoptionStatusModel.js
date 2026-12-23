/**
 * @file        adoptionStatusModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Modèle d'accès aux données pour la table `adoption_statuses`.
 */

const { pool } = require('../config/db');

/**
 * Récupère tous les statuts d'adoption triés par identifiant.
 *
 * @async
 * @returns {Promise<Object[]>} Liste des statuts d'adoption
 */
async function findAllAdoptionStatuses() {
  const [rows] = await pool.execute('SELECT id, name FROM adoption_statuses ORDER BY id');
  return rows;
}

/**
 * Récupère un statut d'adoption par son identifiant.
 *
 * @async
 * @param {number} id - Identifiant du statut d'adoption
 * @returns {Promise<Object|null>} Le statut trouvé ou null
 */
async function findAdoptionStatusById(id) {
  const [rows] = await pool.execute('SELECT id, name FROM adoption_statuses WHERE id = ?', [id]);
  return rows[0] || null;
}

/**
 * Crée un nouveau statut d'adoption.
 *
 * @async
 * @param {string} name - Nom unique du statut d'adoption
 * @returns {Promise<Object>} Le statut créé
 */
async function createAdoptionStatus(name) {
  const [result] = await pool.execute('INSERT INTO adoption_statuses (name) VALUES (?)', [name]);
  return { id: result.insertId, name };
}

/**
 * Met à jour le nom d'un statut d'adoption.
 *
 * @async
 * @param {number} id - Identifiant du statut d'adoption
 * @param {string} name - Nouveau nom unique
 * @returns {Promise<boolean>} true si le statut d'adoption existe et a été mis à jour
 */
async function updateAdoptionStatus(id, name) {
  const [result] = await pool.execute('UPDATE adoption_statuses SET name = ? WHERE id = ?', [name, id]);
  return result.affectedRows > 0;
}

/**
 * Supprime un statut d'adoption.
 * Lève une erreur MySQL ER_ROW_IS_REFERENCED_2 si le statut d'adoption est encore utilisé.
 *
 * @async
 * @param {number} id - Identifiant du statut d'adoption
 * @returns {Promise<boolean>} true si le statut d'adoption a été supprimé
 */
async function deleteAdoptionStatus(id) {
  const [result] = await pool.execute('DELETE FROM adoption_statuses WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = {
  findAllAdoptionStatuses,
  findAdoptionStatusById,
  createAdoptionStatus,
  updateAdoptionStatus,
  deleteAdoptionStatus,
};
