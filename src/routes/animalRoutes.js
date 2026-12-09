/**
 * @file        animalRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Définition des routes de gestion des animaux (/api/animals).
 */

const express = require('express');
const animalController = require('../controllers/animalController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/animals - Liste de tous les animaux (avec jointures)
router.get('/', animalController.getAllAnimals);

// GET /api/animals/:id - Détail d'un animal (avec jointures)
router.get('/:id', animalController.getAnimalById);

// POST /api/animals - Création d'un animal (token requis)
router.post('/', authMiddleware, animalController.createAnimal);

// PUT /api/animals/:id - Modification d'un animal (token requis)
router.put('/:id', authMiddleware, animalController.updateAnimal);

// DELETE /api/animals/:id - Suppression d'un animal (token requis)
router.delete('/:id', authMiddleware, animalController.deleteAnimal);

module.exports = router;
