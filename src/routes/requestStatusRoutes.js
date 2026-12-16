/**
 * @file        requestStatusRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Définition des routes des statuts de demande (/api/request-statuses).
 */

const express = require('express');
const requestStatusController = require('../controllers/requestStatusController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/request-statuses - Liste de tous les statuts de demande
router.get('/', requestStatusController.getAllRequestStatuses);

// GET /api/request-statuses/:id - Détail d'un statut de demande
router.get('/:id', requestStatusController.getRequestStatusById);

// POST /api/request-statuses - Création d'un statut de demande (token requis)
router.post('/', authMiddleware, requestStatusController.createRequestStatus);

// PUT /api/request-statuses/:id - Modification d'un statut de demande (token requis)
router.put('/:id', authMiddleware, requestStatusController.updateRequestStatus);

// DELETE /api/request-statuses/:id - Suppression d'un statut de demande (token requis)
router.delete('/:id', authMiddleware, requestStatusController.deleteRequestStatus);

module.exports = router;
