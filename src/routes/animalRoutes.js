/**
 * @file        animalRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Définition des routes de gestion des pensionnaires (/api/animals).
 */

const express = require('express');
const animalController = require('../controllers/animalController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

/**
 * @route   GET /api/animals
 * @desc    Récupère la liste des animaux enrichie par jointures (espèce, statut, enclos)
 * @access  Public
 */
router.get('/', animalController.getAllAnimals);

/**
 * @route   GET /api/animals/:id
 * @desc    Récupère le détail d'un animal enrichi par jointures
 * @access  Public
 */
router.get('/:id', animalController.getAnimalById);

/**
 * @route   POST /api/animals
 * @desc    Enregistre un nouvel animal après vérification des clés étrangères
 * @access  Privé (Bearer JWT)
 */
router.post('/', authMiddleware, animalController.createAnimal);

/**
 * @route   PUT /api/animals/:id
 * @desc    Met à jour les informations d'un animal existant
 * @access  Privé (Bearer JWT)
 */
router.put('/:id', authMiddleware, animalController.updateAnimal);

/**
 * @route   DELETE /api/animals/:id
 * @desc    Supprime un animal sans demandes d'adoption rattachées
 * @access  Privé (Bearer JWT)
 */
router.delete('/:id', authMiddleware, animalController.deleteAnimal);

module.exports = router;
