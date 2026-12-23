/**
 * @file        roleModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Modèle d'accès aux données pour la table `roles`.
 */

const { pool } = require('../config/db');

/**
 * Récupère tous les rôles triés par identifiant.
 *
 * @async
 * @returns {Promise<Object[]>} Liste des rôles
 */
async function findAllRoles() {
  const [rows] = await pool.execute('SELECT id, name FROM roles ORDER BY id');
  return rows;
}

/**
 * Crée un nouveau rôle.
 *
 * @async
 * @param {string} name - Nom unique du rôle
 * @returns {Promise<Object>} Le rôle créé
 */
async function createRole(name) {
  const [result] = await pool.execute('INSERT INTO roles (name) VALUES (?)', [name]);
  return { id: result.insertId, name };
}

/**
 * Récupère un rôle par son identifiant.
 *
 * @async
 * @param {number} id - Identifiant du rôle
 * @returns {Promise<Object|null>} Le rôle trouvé ou null
 */
async function findRoleById(id) {
  const [rows] = await pool.execute('SELECT id, name FROM roles WHERE id = ?', [id]);
  return rows[0] || null;
}

/**
 * Met à jour le nom d'un rôle.
 *
 * @async
 * @param {number} id - Identifiant du rôle
 * @param {string} name - Nouveau nom unique
 * @returns {Promise<boolean>} true si le rôle existe et a été mis à jour
 */
async function updateRole(id, name) {
  const [result] = await pool.execute('UPDATE roles SET name = ? WHERE id = ?', [name, id]);
  return result.affectedRows > 0;
}

/**
 * Supprime un rôle.
 * Lève une erreur MySQL ER_ROW_IS_REFERENCED_2 si le rôle est encore utilisé.
 *
 * @async
 * @param {number} id - Identifiant du rôle
 * @returns {Promise<boolean>} true si le rôle a été supprimé
 */
async function deleteRole(id) {
  const [result] = await pool.execute('DELETE FROM roles WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = {
  findAllRoles,
  findRoleById,
  createRole,
  updateRole,
  deleteRole,
};
