/**
 * @file        enclosureRoutes.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     09.12.2026
 * @modified    09.12.2026
 * @version     1.0
 * @description Définition des routes de gestion des enclos (/api/enclosures).
 */

const express = require('express');
const enclosureController = require('../controllers/enclosureController');
const authMiddleware = require('../middlewares/authMiddleware');

const router = express.Router();

// GET /api/enclosures - Liste de tous les enclos
router.get('/', enclosureController.getAllEnclosures);

// GET /api/enclosures/:id - Détail d'un enclos
router.get('/:id', enclosureController.getEnclosureById);

// POST /api/enclosures - Création d'un enclos (token requis)
router.post('/', authMiddleware, enclosureController.createEnclosure);

// PUT /api/enclosures/:id - Modification d'un enclos (token requis)
router.put('/:id', authMiddleware, enclosureController.updateEnclosure);

// DELETE /api/enclosures/:id - Suppression d'un enclos (token requis)
router.delete('/:id', authMiddleware, enclosureController.deleteEnclosure);

module.exports = router;
