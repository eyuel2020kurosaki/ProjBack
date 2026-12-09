/**
 * @file        adoptionStatusModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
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

module.exports = {
  findAllAdoptionStatuses,
  findAdoptionStatusById,
  createAdoptionStatus,
};
