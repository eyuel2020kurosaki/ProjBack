/**
 * @file        staffModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     25.11.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Modèle d'accès aux données pour les tables `staff` et `roles`.
 */

const { pool } = require('../config/db');

/**
 * Recherche un membre du personnel par son adresse email.
 *
 * @async
 * @param {string} email - Email du membre du personnel
 * @returns {Promise<Object|null>} L'utilisateur trouvé ou null
 */
async function findStaffByEmail(email) {
  const [rows] = await pool.execute(
    'SELECT id, lastname, firstname, email, password, roles_id FROM staff WHERE email = ?',
    [email]
  );
  return rows[0] || null;
}

/**
 * Vérifie si un rôle existe en base de données.
 *
 * @async
 * @param {number} roleId - Identifiant du rôle
 * @returns {Promise<boolean>} true si le rôle existe, false sinon
 */
async function roleExists(roleId) {
  const [rows] = await pool.execute('SELECT id FROM roles WHERE id = ?', [roleId]);
  return rows.length > 0;
}

/**
 * Insère un nouveau membre du personnel en base de données.
 *
 * @async
 * @param {Object} staffData - Données du membre du personnel
 * @param {string} staffData.lastname - Nom de famille
 * @param {string} staffData.firstname - Prénom
 * @param {string} staffData.email - Adresse email unique
 * @param {string} staffData.passwordHash - Mot de passe haché (bcrypt)
 * @param {number} staffData.roles_id - Identifiant du rôle
 * @returns {Promise<Object>} Les informations non sensibles de l'utilisateur créé
 */
async function createStaff({ lastname, firstname, email, passwordHash, roles_id }) {
  const [result] = await pool.execute(
    'INSERT INTO staff (lastname, firstname, email, password, roles_id) VALUES (?, ?, ?, ?, ?)',
    [lastname, firstname, email, passwordHash, roles_id]
  );

  return {
    id: result.insertId,
    lastname,
    firstname,
    email,
    roles_id,
  };
}

/**
 * Récupère tous les membres du personnel avec le nom de leur rôle (sans mot de passe).
 *
 * @async
 * @returns {Promise<Object[]>} Liste des membres du personnel
 */
async function findAllStaff() {
  const [rows] = await pool.execute(
    `SELECT s.id, s.lastname, s.firstname, s.email, s.roles_id, r.name AS roleName
     FROM staff s
     INNER JOIN roles r ON s.roles_id = r.id
     ORDER BY s.id`
  );
  return rows;
}

/**
 * Récupère un membre du personnel par son identifiant (sans mot de passe).
 *
 * @async
 * @param {number} id - Identifiant du membre du personnel
 * @returns {Promise<Object|null>} L'utilisateur trouvé ou null
 */
async function findStaffById(id) {
  const [rows] = await pool.execute(
    `SELECT s.id, s.lastname, s.firstname, s.email, s.roles_id, r.name AS roleName
     FROM staff s
     INNER JOIN roles r ON s.roles_id = r.id
     WHERE s.id = ?`,
    [id]
  );
  return rows[0] || null;
}

/**
 * Met à jour un membre du personnel (avec re-hachage du mot de passe si fourni).
 *
 * @async
 * @param {number} id - Identifiant du membre du personnel
 * @param {Object} data - Champs à mettre à jour
 * @returns {Promise<Object|null>} L'utilisateur mis à jour (sans mot de passe) ou null
 */
async function updateStaff(id, { lastname, firstname, email, passwordHash, roles_id }) {
  let result;
  if (passwordHash) {
    [result] = await pool.execute(
      `UPDATE staff
       SET lastname = ?, firstname = ?, email = ?, password = ?, roles_id = ?
       WHERE id = ?`,
      [lastname, firstname, email, passwordHash, roles_id, id]
    );
  } else {
    [result] = await pool.execute(
      `UPDATE staff
       SET lastname = ?, firstname = ?, email = ?, roles_id = ?
       WHERE id = ?`,
      [lastname, firstname, email, roles_id, id]
    );
  }

  if (result.affectedRows === 0) return null;
  return findStaffById(id);
}

/**
 * Supprime un membre du personnel par son identifiant.
 *
 * @async
 * @param {number} id - Identifiant du membre du personnel
 * @returns {Promise<boolean>} true si un membre a été supprimé
 */
async function deleteStaff(id) {
  const [result] = await pool.execute('DELETE FROM staff WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = {
  findStaffByEmail,
  roleExists,
  createStaff,
  findAllStaff,
  findStaffById,
  updateStaff,
  deleteStaff,
};
