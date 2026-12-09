/**
 * @file        requestStatusModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Modèle d'accès aux données pour la table `request_statuses`.
 */

const { pool } = require('../config/db');

/**
 * Récupère tous les statuts de demande triés par identifiant.
 *
 * @async
 * @returns {Promise<Object[]>} Liste des statuts de demande
 */
async function findAllRequestStatuses() {
  const [rows] = await pool.execute('SELECT id, name FROM request_statuses ORDER BY id');
  return rows;
}

/**
 * Récupère un statut de demande par son identifiant.
 *
 * @async
 * @param {number} id - Identifiant du statut
 * @returns {Promise<Object|null>} Le statut trouvé ou null
 */
async function findRequestStatusById(id) {
  const [rows] = await pool.execute('SELECT id, name FROM request_statuses WHERE id = ?', [id]);
  return rows[0] || null;
}

/**
 * Récupère le statut attribué par défaut à une nouvelle demande
 * (le premier statut créé, ex. « En attente »).
 *
 * @async
 * @returns {Promise<Object|null>} Le statut par défaut ou null si la table est vide
 */
async function findDefaultRequestStatus() {
  const [rows] = await pool.execute('SELECT id, name FROM request_statuses ORDER BY id LIMIT 1');
  return rows[0] || null;
}

/**
 * Crée un nouveau statut de demande.
 *
 * @async
 * @param {string} name - Nom unique du statut
 * @returns {Promise<Object>} Le statut créé
 */
async function createRequestStatus(name) {
  const [result] = await pool.execute('INSERT INTO request_statuses (name) VALUES (?)', [name]);
  return { id: result.insertId, name };
}

module.exports = {
  findAllRequestStatuses,
  findRequestStatusById,
  findDefaultRequestStatus,
  createRequestStatus,
};
