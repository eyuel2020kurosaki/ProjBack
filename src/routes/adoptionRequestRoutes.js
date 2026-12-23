/**
 * @file        adoptionRequestRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Définition des routes des demandes d'adoption (/api/adoption-requests).
 */

const express = require('express');
const adoptionRequestController = require('../controllers/adoptionRequestController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

/**
 * @route   GET /api/adoption-requests
 * @desc    Récupère la liste des demandes d'adoption (protégé : contient des données personnelles)
 * @access  Privé (Bearer JWT)
 */
router.get('/', authMiddleware, adoptionRequestController.getAllAdoptionRequests);

/**
 * @route   GET /api/adoption-requests/:id
 * @desc    Récupère le détail d'une demande d'adoption par son identifiant
 * @access  Privé (Bearer JWT)
 */
router.get('/:id', authMiddleware, adoptionRequestController.getAdoptionRequestById);

/**
 * @route   POST /api/adoption-requests
 * @desc    Dépose publiquement un dossier de demande d'adoption pour un animal
 * @access  Public
 */
router.post('/', adoptionRequestController.createAdoptionRequest);

/**
 * @route   PUT /api/adoption-requests/:id
 * @desc    Met à jour le statut de traitement d'une demande d'adoption
 * @access  Privé (Bearer JWT)
 */
router.put('/:id', authMiddleware, adoptionRequestController.updateAdoptionRequest);

/**
 * @route   DELETE /api/adoption-requests/:id
 * @desc    Supprime une demande d'adoption
 * @access  Privé (Bearer JWT)
 */
router.delete('/:id', authMiddleware, adoptionRequestController.deleteAdoptionRequest);

module.exports = router;
