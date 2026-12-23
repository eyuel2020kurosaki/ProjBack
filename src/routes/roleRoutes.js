/**
 * @file        roleRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Définition des routes d'administration des rôles (/api/roles).
 */

const express = require('express');
const roleController = require('../controllers/roleController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// Toutes les routes d'administration des rôles nécessitent un token JWT valide
router.use(authMiddleware);

/**
 * @route   GET /api/roles
 * @desc    Récupère la liste de tous les rôles
 * @access  Privé (Bearer JWT)
 */
router.get('/', roleController.getAllRoles);

/**
 * @route   GET /api/roles/:id
 * @desc    Récupère le détail d'un rôle par son identifiant
 * @access  Privé (Bearer JWT)
 */
router.get('/:id', roleController.getRoleById);

/**
 * @route   POST /api/roles
 * @desc    Crée un nouveau rôle unique
 * @access  Privé (Bearer JWT)
 */
router.post('/', roleController.createRole);

/**
 * @route   PUT /api/roles/:id
 * @desc    Met à jour le nom d'un rôle existant
 * @access  Privé (Bearer JWT)
 */
router.put('/:id', roleController.updateRole);

/**
 * @route   DELETE /api/roles/:id
 * @desc    Supprime un rôle non référencé par un membre du personnel
 * @access  Privé (Bearer JWT)
 */
router.delete('/:id', roleController.deleteRole);

module.exports = router;
