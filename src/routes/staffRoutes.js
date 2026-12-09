/**
 * @file        staffRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Définition des routes d'administration du personnel (/api/staff).
 */

const express = require('express');
const staffController = require('../controllers/staffController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// Toutes les routes /api/staff sont protégées par JWT
router.use(authMiddleware);

// GET /api/staff - Liste du personnel (sans mot de passe)
router.get('/', staffController.getAllStaff);

// GET /api/staff/:id - Détail d'un membre du personnel (sans mot de passe)
router.get('/:id', staffController.getStaffById);

// PUT /api/staff/:id - Modification d'un membre du personnel
router.put('/:id', staffController.updateStaff);

// DELETE /api/staff/:id - Suppression d'un membre du personnel
router.delete('/:id', staffController.deleteStaff);

module.exports = router;
