/**
 * @file        requestStatusRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Définition des routes des statuts de demande d'adoption (/api/request-statuses).
 */

const express = require('express');
const requestStatusController = require('../controllers/requestStatusController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

/**
 * @route   GET /api/request-statuses
 * @desc    Récupère la liste de tous les statuts de demande
 * @access  Public
 */
router.get('/', requestStatusController.getAllRequestStatuses);

/**
 * @route   GET /api/request-statuses/:id
 * @desc    Récupère le détail d'un statut de demande par son identifiant
 * @access  Public
 */
router.get('/:id', requestStatusController.getRequestStatusById);

/**
 * @route   POST /api/request-statuses
 * @desc    Crée un nouveau statut de demande unique
 * @access  Privé (Bearer JWT)
 */
router.post('/', authMiddleware, requestStatusController.createRequestStatus);

/**
 * @route   PUT /api/request-statuses/:id
 * @desc    Met à jour le nom d'un statut de demande existant
 * @access  Privé (Bearer JWT)
 */
router.put('/:id', authMiddleware, requestStatusController.updateRequestStatus);

/**
 * @route   DELETE /api/request-statuses/:id
 * @desc    Supprime un statut de demande non utilisé par des demandes d'adoption
 * @access  Privé (Bearer JWT)
 */
router.delete('/:id', authMiddleware, requestStatusController.deleteRequestStatus);

module.exports = router;
