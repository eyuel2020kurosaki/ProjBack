/**
 * @file        authRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     25.11.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Définition des routes publiques d'authentification (/api/auth).
 */

const express = require('express');
const authController = require('../controllers/authController');

const router = express.Router();

/**
 * @route   POST /api/auth/register
 * @desc    Inscription d'un nouveau membre du personnel (mot de passe haché avec bcrypt)
 * @access  Public
 */
router.post('/register', authController.register);

/**
 * @route   POST /api/auth/login
 * @desc    Authentification d'un membre du personnel et émission d'un token JWT
 * @access  Public
 */
router.post('/login', authController.login);

module.exports = router;
