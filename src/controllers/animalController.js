/**
 * @file        animalController.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Contrôleur gérant le CRUD des pensionnaires (/api/animals) avec
 *              validation des données métier et vérification préalable des
 *              clés étrangères (`enclosures_id`, `species_id`, `adoption_statuses_id`).
 */

const animalModel = require('../models/animalModel');
const enclosureModel = require('../models/enclosureModel');
const speciesModel = require('../models/speciesModel');
const adoptionStatusModel = require('../models/adoptionStatusModel');

/**
 * Crée une erreur HTTP transmise au middleware errorHandler.
 *
 * @param {number} status - Code HTTP
 * @param {string} message - Message renvoyé au client
 * @returns {Error} Erreur avec la propriété `status`
 */
function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

/**
 * Valide et convertit un identifiant entier strictement positif.
 *
 * @param {*} value - Valeur à convertir
 * @returns {number|null} L'entier positif ou null
 */
function parsePositiveInt(value) {
  if (value === undefined || value === null || value === '') return null;
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : null;
}

/**
 * Valide les champs d'un animal reçus dans req.body.
 *
 * @param {Object} body - Corps de la requête
 * @returns {{data?: Object, error?: string}} Données normalisées ou message d'erreur
 */
function validateAnimalPayload(body) {
  const { name, approxAge, arrivalDate, enclosures_id, species_id, adoption_statuses_id } =
    body || {};

  // Nom obligatoire (VARCHAR(100) dans le MLD)
  const trimmedName = typeof name === 'string' ? name.trim() : '';
  if (!trimmedName || trimmedName.length > 100) {
    return { error: 'Le champ name est requis (chaîne non vide de 100 caractères maximum).' };
  }

  // Âge approximatif entier >= 0 (0 autorisé pour les animaux de moins d'un an)
  if (approxAge === undefined || approxAge === null || approxAge === '') {
    return { error: 'Le champ approxAge est requis et doit être un entier >= 0.' };
  }
  const age = Number(approxAge);
  if (!Number.isInteger(age) || age < 0) {
    return { error: 'Le champ approxAge doit être un entier >= 0.' };
  }

  // Date d'arrivée au format ISO court YYYY-MM-DD
  const dateStr = typeof arrivalDate === 'string' ? arrivalDate.trim() : '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr) || Number.isNaN(Date.parse(dateStr))) {
    return { error: 'Le champ arrivalDate est requis au format YYYY-MM-DD.' };
  }

  // Clés étrangères obligatoires (entiers strictement positifs)
  const enclosureId = parsePositiveInt(enclosures_id);
  const speciesId = parsePositiveInt(species_id);
  const statusId = parsePositiveInt(adoption_statuses_id);

  if (!enclosureId || !speciesId || !statusId) {
    return {
      error:
        'Les clés étrangères enclosures_id, species_id et adoption_statuses_id doivent être des entiers positifs.',
    };
  }

  return {
    data: {
      name: trimmedName,
      approxAge: age,
      arrivalDate: dateStr,
      enclosures_id: enclosureId,
      species_id: speciesId,
      adoption_statuses_id: statusId,
    },
  };
}

/**
 * Vérifie en parallèle que les trois clés étrangères référencées existent en base.
 *
 * @async
 * @param {Object} ids
 * @param {number} ids.enclosures_id
 * @param {number} ids.species_id
 * @param {number} ids.adoption_statuses_id
 * @returns {Promise<string|null>} Message d'erreur si une référence manque, sinon null
 */
async function validateForeignKeys({ enclosures_id, species_id, adoption_statuses_id }) {
  const [enclosure, species, adoptionStatus] = await Promise.all([
    enclosureModel.findEnclosureById(enclosures_id),
    speciesModel.findSpeciesById(species_id),
    adoptionStatusModel.findAdoptionStatusById(adoption_statuses_id),
  ]);

  if (!enclosure) return `Enclos ${enclosures_id} (enclosures_id) introuvable.`;
  if (!species) return `Espèce ${species_id} (species_id) introuvable.`;
  if (!adoptionStatus) {
    return `Statut d'adoption ${adoption_statuses_id} (adoption_statuses_id) introuvable.`;
  }
  return null;
}

/**
 * Liste tous les animaux avec leurs informations jointes (espèce, statut, enclos).
 *
 * @async
 * @route   GET /api/animals
 * @access  Public
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function getAllAnimals(req, res, next) {
  try {
    const animals = await animalModel.findAllAnimals();
    return res.status(200).json({ status: 'success', data: animals });
  } catch (err) {
    return next(err);
  }
}

/**
 * Renvoie le détail d'un animal avec ses informations jointes.
 *
 * @async
 * @route   GET /api/animals/:id
 * @access  Public
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function getAnimalById(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const animal = await animalModel.findAnimalById(id);
    if (!animal) return next(httpError(404, `Animal ${id} introuvable.`));

    return res.status(200).json({ status: 'success', data: animal });
  } catch (err) {
    return next(err);
  }
}

/**
 * Crée un nouvel animal après validation des champs et des clés étrangères.
 *
 * @async
 * @route   POST /api/animals
 * @access  Privé (token JWT)
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function createAnimal(req, res, next) {
  try {
    const { data, error } = validateAnimalPayload(req.body);
    if (error) return next(httpError(400, error));

    const fkError = await validateForeignKeys(data);
    if (fkError) return next(httpError(400, fkError));

    const animal = await animalModel.createAnimal(data);
    return res.status(201).json({
      status: 'success',
      message: 'Animal créé avec succès.',
      data: animal,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Met à jour un animal existant après validation des champs et des clés étrangères.
 *
 * @async
 * @route   PUT /api/animals/:id
 * @access  Privé (token JWT)
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function updateAnimal(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const { data, error } = validateAnimalPayload(req.body);
    if (error) return next(httpError(400, error));

    const fkError = await validateForeignKeys(data);
    if (fkError) return next(httpError(400, fkError));

    const updatedAnimal = await animalModel.updateAnimal(id, data);
    if (!updatedAnimal) return next(httpError(404, `Animal ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: 'Animal mis à jour avec succès.',
      data: updatedAnimal,
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * Supprime un animal.
 * Refuse la suppression (409) si des demandes d'adoption y sont rattachées.
 *
 * @async
 * @route   DELETE /api/animals/:id
 * @access  Privé (token JWT)
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function deleteAnimal(req, res, next) {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return next(httpError(400, "L'identifiant doit être un entier positif."));

    const deleted = await animalModel.deleteAnimal(id);
    if (!deleted) return next(httpError(404, `Animal ${id} introuvable.`));

    return res.status(200).json({
      status: 'success',
      message: `Animal ${id} supprimé avec succès.`,
    });
  } catch (err) {
    // Protection MySQL ON DELETE RESTRICT si une demande d'adoption cible cet animal
    if (err.code === 'ER_ROW_IS_REFERENCED_2') {
      return next(
        httpError(
          409,
          "Impossible de supprimer cet animal : des demandes d'adoption y sont rattachées."
        )
      );
    }
    return next(err);
  }
}

module.exports = {
  getAllAnimals,
  getAnimalById,
  createAnimal,
  updateAnimal,
  deleteAnimal,
};
