/**
 * @file        speciesModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Modèle d'accès aux données pour la table `species`.
 */

const { pool } = require('../config/db');

/**
 * Récupère toutes les espèces triées par identifiant.
 *
 * @async
 * @returns {Promise<Object[]>} Liste des espèces
 */
async function findAllSpecies() {
  const [rows] = await pool.execute('SELECT id, name FROM species ORDER BY id');
  return rows;
}

/**
 * Récupère une espèce par son identifiant.
 *
 * @async
 * @param {number} id - Identifiant de l'espèce
 * @returns {Promise<Object|null>} L'espèce trouvée ou null
 */
async function findSpeciesById(id) {
  const [rows] = await pool.execute('SELECT id, name FROM species WHERE id = ?', [id]);
  return rows[0] || null;
}

/**
 * Crée une nouvelle espèce.
 *
 * @async
 * @param {string} name - Nom unique de l'espèce
 * @returns {Promise<Object>} L'espèce créée
 */
async function createSpecies(name) {
  const [result] = await pool.execute('INSERT INTO species (name) VALUES (?)', [name]);
  return { id: result.insertId, name };
}

/**
 * Met à jour le nom d'une espèce.
 *
 * @async
 * @param {number} id - Identifiant de l'espèce
 * @param {string} name - Nouveau nom unique
 * @returns {Promise<boolean>} true si l'espèce existe et a été mise à jour
 */
async function updateSpecies(id, name) {
  const [result] = await pool.execute('UPDATE species SET name = ? WHERE id = ?', [name, id]);
  return result.affectedRows > 0;
}

/**
 * Supprime une espèce.
 * Lève une erreur MySQL ER_ROW_IS_REFERENCED_2 si l'espèce est encore utilisée.
 *
 * @async
 * @param {number} id - Identifiant de l'espèce
 * @returns {Promise<boolean>} true si l'espèce a été supprimée
 */
async function deleteSpecies(id) {
  const [result] = await pool.execute('DELETE FROM species WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = {
  findAllSpecies,
  findSpeciesById,
  createSpecies,
  updateSpecies,
  deleteSpecies,
};
