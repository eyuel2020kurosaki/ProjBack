/**
 * @file        roleRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Définition des routes d'administration des rôles (/api/roles).
 */

const express = require('express');
const roleController = require('../controllers/roleController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// Toutes les routes /api/roles sont protégées par JWT
router.use(authMiddleware);

// GET /api/roles - Liste de tous les rôles
router.get('/', roleController.getAllRoles);

// GET /api/roles/:id - Détail d'un rôle
router.get('/:id', roleController.getRoleById);

// POST /api/roles - Création d'un rôle
router.post('/', roleController.createRole);

// PUT /api/roles/:id - Modification d'un rôle
router.put('/:id', roleController.updateRole);

// DELETE /api/roles/:id - Suppression d'un rôle
router.delete('/:id', roleController.deleteRole);

module.exports = router;
