/**
 * @file        speciesModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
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

module.exports = {
  findAllSpecies,
  findSpeciesById,
  createSpecies,
};
