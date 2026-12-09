/**
 * @file        adoptionRequestRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Définition des routes des demandes d'adoption (/api/adoption-requests).
 */

const express = require('express');
const adoptionRequestController = require('../controllers/adoptionRequestController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/adoption-requests - Liste des demandes (token requis : données personnelles)
router.get('/', authMiddleware, adoptionRequestController.getAllAdoptionRequests);

// GET /api/adoption-requests/:id - Détail d'une demande (token requis : données personnelles)
router.get('/:id', authMiddleware, adoptionRequestController.getAdoptionRequestById);

// POST /api/adoption-requests - Dépôt d'une demande (public)
router.post('/', adoptionRequestController.createAdoptionRequest);

// PUT /api/adoption-requests/:id - Mise à jour du statut (token requis)
router.put('/:id', authMiddleware, adoptionRequestController.updateAdoptionRequest);

// DELETE /api/adoption-requests/:id - Suppression d'une demande (token requis)
router.delete('/:id', authMiddleware, adoptionRequestController.deleteAdoptionRequest);

module.exports = router;
