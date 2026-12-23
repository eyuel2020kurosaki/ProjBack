/**
 * @file        adoptionStatusRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Définition des routes des statuts d'adoption (/api/adoption-statuses).
 */

const express = require('express');
const adoptionStatusController = require('../controllers/adoptionStatusController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

/**
 * @route   GET /api/adoption-statuses
 * @desc    Récupère la liste de tous les statuts d'adoption
 * @access  Public
 */
router.get('/', adoptionStatusController.getAllAdoptionStatuses);

/**
 * @route   GET /api/adoption-statuses/:id
 * @desc    Récupère le détail d'un statut d'adoption par son identifiant
 * @access  Public
 */
router.get('/:id', adoptionStatusController.getAdoptionStatusById);

/**
 * @route   POST /api/adoption-statuses
 * @desc    Crée un nouveau statut d'adoption unique
 * @access  Privé (Bearer JWT)
 */
router.post('/', authMiddleware, adoptionStatusController.createAdoptionStatus);

/**
 * @route   PUT /api/adoption-statuses/:id
 * @desc    Met à jour le nom d'un statut d'adoption existant
 * @access  Privé (Bearer JWT)
 */
router.put('/:id', authMiddleware, adoptionStatusController.updateAdoptionStatus);

/**
 * @route   DELETE /api/adoption-statuses/:id
 * @desc    Supprime un statut d'adoption non utilisé par des animaux
 * @access  Privé (Bearer JWT)
 */
router.delete('/:id', authMiddleware, adoptionStatusController.deleteAdoptionStatus);

module.exports = router;
