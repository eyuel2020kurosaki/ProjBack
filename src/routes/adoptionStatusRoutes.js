/**
 * @file        adoptionStatusRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Définition des routes des statuts d'adoption (/api/adoption-statuses).
 */

const express = require('express');
const adoptionStatusController = require('../controllers/adoptionStatusController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/adoption-statuses - Liste de tous les statuts d'adoption
router.get('/', adoptionStatusController.getAllAdoptionStatuses);

// POST /api/adoption-statuses - Création d'un statut d'adoption (token requis)
router.post('/', authMiddleware, adoptionStatusController.createAdoptionStatus);

module.exports = router;
