/**
 * @file        roleRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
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

// POST /api/roles - Création d'un rôle
router.post('/', roleController.createRole);

module.exports = router;
