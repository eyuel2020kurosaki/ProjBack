/**
 * @file        enclosureModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Modèle d'accès aux données pour la table `enclosures`.
 */

const { pool } = require('../config/db');

/**
 * Récupère la liste de tous les enclos.
 *
 * @async
 * @returns {Promise<Object[]>} Liste des enclos
 */
async function findAllEnclosures() {
  const [rows] = await pool.execute('SELECT id, maxCapacity FROM enclosures ORDER BY id');
  return rows;
}

/**
 * Récupère un enclos par son identifiant.
 *
 * @async
 * @param {number} id - Identifiant de l'enclos
 * @returns {Promise<Object|null>} L'enclos trouvé ou null
 */
async function findEnclosureById(id) {
  const [rows] = await pool.execute('SELECT id, maxCapacity FROM enclosures WHERE id = ?', [id]);
  return rows[0] || null;
}

/**
 * Crée un nouvel enclos.
 *
 * @async
 * @param {number} maxCapacity - Capacité maximale d'animaux
 * @returns {Promise<Object>} L'enclos créé
 */
async function createEnclosure(maxCapacity) {
  const [result] = await pool.execute('INSERT INTO enclosures (maxCapacity) VALUES (?)', [
    maxCapacity,
  ]);
  return { id: result.insertId, maxCapacity };
}

/**
 * Met à jour la capacité maximale d'un enclos.
 *
 * @async
 * @param {number} id - Identifiant de l'enclos
 * @param {number} maxCapacity - Nouvelle capacité maximale
 * @returns {Promise<boolean>} true si un enclos a été trouvé et mis à jour
 */
async function updateEnclosure(id, maxCapacity) {
  const [result] = await pool.execute('UPDATE enclosures SET maxCapacity = ? WHERE id = ?', [
    maxCapacity,
    id,
  ]);
  return result.affectedRows > 0;
}

/**
 * Supprime un enclos.
 * Lève une erreur MySQL ER_ROW_IS_REFERENCED_2 si des animaux y sont encore rattachés.
 *
 * @async
 * @param {number} id - Identifiant de l'enclos
 * @returns {Promise<boolean>} true si un enclos a été supprimé
 */
async function deleteEnclosure(id) {
  const [result] = await pool.execute('DELETE FROM enclosures WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = {
  findAllEnclosures,
  findEnclosureById,
  createEnclosure,
  updateEnclosure,
  deleteEnclosure,
};
