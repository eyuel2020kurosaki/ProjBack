/**
 * @file        roleModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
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

module.exports = {
  findAllRoles,
  createRole,
};
