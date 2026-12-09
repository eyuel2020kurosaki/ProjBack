/**
 * @file        requestStatusRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Définition des routes des statuts de demande (/api/request-statuses).
 */

const express = require('express');
const requestStatusController = require('../controllers/requestStatusController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/request-statuses - Liste de tous les statuts de demande
router.get('/', requestStatusController.getAllRequestStatuses);

// POST /api/request-statuses - Création d'un statut de demande (token requis)
router.post('/', authMiddleware, requestStatusController.createRequestStatus);

module.exports = router;
