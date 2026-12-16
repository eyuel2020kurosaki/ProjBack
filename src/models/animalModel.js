/**
 * @file        animalModel.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Modèle d'accès aux données pour la table `animals` avec jointures.
 */

const { pool } = require('../config/db');

const ANIMAL_SELECT_WITH_JOINS = `
  SELECT
    a.id,
    a.name,
    a.approxAge,
    DATE_FORMAT(a.arrivalDate, '%Y-%m-%d') AS arrivalDate,
    a.enclosures_id,
    e.maxCapacity AS enclosureMaxCapacity,
    a.species_id,
    s.name AS speciesName,
    a.adoption_statuses_id,
    st.name AS adoptionStatusName
  FROM animals a
  INNER JOIN enclosures e ON a.enclosures_id = e.id
  INNER JOIN species s ON a.species_id = s.id
  INNER JOIN adoption_statuses st ON a.adoption_statuses_id = st.id
`;

/**
 * Récupère tous les animaux avec les noms de l'espèce, du statut d'adoption et les infos de l'enclos.
 *
 * @async
 * @returns {Promise<Object[]>} Liste des animaux enrichie par jointure
 */
async function findAllAnimals() {
  const [rows] = await pool.execute(`${ANIMAL_SELECT_WITH_JOINS} ORDER BY a.id`);
  return rows;
}

/**
 * Récupère un animal par son identifiant avec ses informations liées.
 *
 * @async
 * @param {number} id - Identifiant de l'animal
 * @returns {Promise<Object|null>} L'animal trouvé ou null
 */
async function findAnimalById(id) {
  const [rows] = await pool.execute(`${ANIMAL_SELECT_WITH_JOINS} WHERE a.id = ?`, [id]);
  return rows[0] || null;
}

/**
 * Crée un nouvel animal en base de données.
 *
 * @async
 * @param {Object} data - Données de l'animal
 * @returns {Promise<Object>} L'animal créé avec ses infos jointes
 */
async function createAnimal({
  name,
  approxAge,
  arrivalDate,
  enclosures_id,
  species_id,
  adoption_statuses_id,
}) {
  const [result] = await pool.execute(
    `INSERT INTO animals (name, approxAge, arrivalDate, enclosures_id, species_id, adoption_statuses_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, approxAge, arrivalDate, enclosures_id, species_id, adoption_statuses_id]
  );
  return findAnimalById(result.insertId);
}

/**
 * Met à jour un animal existant.
 *
 * @async
 * @param {number} id - Identifiant de l'animal
 * @param {Object} data - Nouvelles données de l'animal
 * @returns {Promise<Object|null>} L'animal mis à jour ou null si introuvable
 */
async function updateAnimal(
  id,
  { name, approxAge, arrivalDate, enclosures_id, species_id, adoption_statuses_id }
) {
  const [result] = await pool.execute(
    `UPDATE animals
     SET name = ?, approxAge = ?, arrivalDate = ?, enclosures_id = ?, species_id = ?, adoption_statuses_id = ?
     WHERE id = ?`,
    [name, approxAge, arrivalDate, enclosures_id, species_id, adoption_statuses_id, id]
  );
  if (result.affectedRows === 0) return null;
  return findAnimalById(id);
}

/**
 * Supprime un animal par son identifiant.
 *
 * @async
 * @param {number} id - Identifiant de l'animal
 * @returns {Promise<boolean>} true si un animal a été supprimé
 */
async function deleteAnimal(id) {
  const [result] = await pool.execute('DELETE FROM animals WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

module.exports = {
  findAllAnimals,
  findAnimalById,
  createAnimal,
  updateAnimal,
  deleteAnimal,
};
