/**
 * @file        speciesRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Définition des routes de gestion des espèces (/api/species).
 */

const express = require('express');
const speciesController = require('../controllers/speciesController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/species - Liste de toutes les espèces
router.get('/', speciesController.getAllSpecies);

// POST /api/species - Création d'une espèce (token requis)
router.post('/', authMiddleware, speciesController.createSpecies);

module.exports = router;
