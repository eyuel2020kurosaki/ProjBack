/**
 * @file        enclosureRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    23.12.2026
 * @version     1.0
 * @description Définition des routes de gestion des enclos (/api/enclosures).
 */

const express = require('express');
const enclosureController = require('../controllers/enclosureController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

/**
 * @route   GET /api/enclosures
 * @desc    Récupère la liste de tous les enclos
 * @access  Public
 */
router.get('/', enclosureController.getAllEnclosures);

/**
 * @route   GET /api/enclosures/:id
 * @desc    Récupère le détail d'un enclos par son identifiant
 * @access  Public
 */
router.get('/:id', enclosureController.getEnclosureById);

/**
 * @route   POST /api/enclosures
 * @desc    Crée un nouvel enclos avec sa capacité maximale
 * @access  Privé (Bearer JWT)
 */
router.post('/', authMiddleware, enclosureController.createEnclosure);

/**
 * @route   PUT /api/enclosures/:id
 * @desc    Modifie la capacité maximale d'un enclos existant
 * @access  Privé (Bearer JWT)
 */
router.put('/:id', authMiddleware, enclosureController.updateEnclosure);

/**
 * @route   DELETE /api/enclosures/:id
 * @desc    Supprime un enclos vide (409 s'il héberge encore des animaux)
 * @access  Privé (Bearer JWT)
 */
router.delete('/:id', authMiddleware, enclosureController.deleteEnclosure);

module.exports = router;
