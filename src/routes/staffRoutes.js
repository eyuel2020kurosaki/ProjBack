/**
 * @file        staffRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Définition des routes d'administration du personnel (/api/staff).
 */

const express = require('express');
const staffController = require('../controllers/staffController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// Toutes les routes d'administration du personnel nécessitent un token JWT valide
router.use(authMiddleware);

/**
 * @route   GET /api/staff
 * @desc    Récupère la liste du personnel avec leur rôle (sans le champ password)
 * @access  Privé (Bearer JWT)
 */
router.get('/', staffController.getAllStaff);

/**
 * @route   GET /api/staff/:id
 * @desc    Récupère le détail d'un membre du personnel (sans le champ password)
 * @access  Privé (Bearer JWT)
 */
router.get('/:id', staffController.getStaffById);

/**
 * @route   PUT /api/staff/:id
 * @desc    Met à jour un membre du personnel (re-hashe le mot de passe s'il est fourni)
 * @access  Privé (Bearer JWT)
 */
router.put('/:id', staffController.updateStaff);

/**
 * @route   DELETE /api/staff/:id
 * @desc    Supprime un compte membre du personnel
 * @access  Privé (Bearer JWT)
 */
router.delete('/:id', staffController.deleteStaff);

module.exports = router;
