/**
 * @file        speciesRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Définition des routes de gestion des espèces (/api/species).
 */

const express = require('express');
const speciesController = require('../controllers/speciesController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/species - Liste de toutes les espèces
router.get('/', speciesController.getAllSpecies);

// GET /api/species/:id - Détail d'une espèce
router.get('/:id', speciesController.getSpeciesById);

// POST /api/species - Création d'une espèce (token requis)
router.post('/', authMiddleware, speciesController.createSpecies);

// PUT /api/species/:id - Modification d'une espèce (token requis)
router.put('/:id', authMiddleware, speciesController.updateSpecies);

// DELETE /api/species/:id - Suppression d'une espèce (token requis)
router.delete('/:id', authMiddleware, speciesController.deleteSpecies);

module.exports = router;
