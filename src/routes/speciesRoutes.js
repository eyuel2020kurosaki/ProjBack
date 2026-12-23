/**
 * @file        speciesRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Définition des routes de gestion des espèces animales (/api/species).
 */

const express = require('express');
const speciesController = require('../controllers/speciesController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

/**
 * @route   GET /api/species
 * @desc    Récupère la liste de toutes les espèces
 * @access  Public
 */
router.get('/', speciesController.getAllSpecies);

/**
 * @route   GET /api/species/:id
 * @desc    Récupère le détail d'une espèce par son identifiant
 * @access  Public
 */
router.get('/:id', speciesController.getSpeciesById);

/**
 * @route   POST /api/species
 * @desc    Crée une nouvelle espèce unique
 * @access  Privé (Bearer JWT)
 */
router.post('/', authMiddleware, speciesController.createSpecies);

/**
 * @route   PUT /api/species/:id
 * @desc    Met à jour le nom d'une espèce existante
 * @access  Privé (Bearer JWT)
 */
router.put('/:id', authMiddleware, speciesController.updateSpecies);

/**
 * @route   DELETE /api/species/:id
 * @desc    Supprime une espèce non rattachée à un animal
 * @access  Privé (Bearer JWT)
 */
router.delete('/:id', authMiddleware, speciesController.deleteSpecies);

module.exports = router;
