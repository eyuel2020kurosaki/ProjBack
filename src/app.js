/**
 * @file        app.js
 * @project     PetREST
 * @author      Taveeporn Matta / Eyuel Worku
 * @created     25.11.2026
 * @modified    16.12.2026
 * @version     1.0
 * @description Point d'entrée et configuration principale du serveur Express.
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const enclosureRoutes = require('./routes/enclosureRoutes');
const speciesRoutes = require('./routes/speciesRoutes');
const adoptionStatusRoutes = require('./routes/adoptionStatusRoutes');
const animalRoutes = require('./routes/animalRoutes');
const roleRoutes = require('./routes/roleRoutes');
const staffRoutes = require('./routes/staffRoutes');
const requestStatusRoutes = require('./routes/requestStatusRoutes');
const adoptionRequestRoutes = require('./routes/adoptionRequestRoutes');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globaux
app.use(cors());
app.use(express.json());

/**
 * @route   GET /ping
 * @desc    Vérifie que le serveur API répond correctement
 * @access  Public
 */
app.get('/ping', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'pong',
  });
});

// Routes de l'API
app.use('/api/auth', authRoutes);
app.use('/api/enclosures', enclosureRoutes);
app.use('/api/species', speciesRoutes);
app.use('/api/adoption-statuses', adoptionStatusRoutes);
app.use('/api/animals', animalRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/request-statuses', requestStatusRoutes);
app.use('/api/adoption-requests', adoptionRequestRoutes);

// Gestion des routes inexistantes (404) — après toutes les routes
app.use(notFound);

// Gestion centralisée des erreurs (toujours en dernier)
app.use(errorHandler);

// Démarrage du serveur uniquement si ce fichier est exécuté directement.
// La connexion MySQL est vérifiée avant d'écouter les requêtes.
if (require.main === module) {
  const { testConnection } = require('./config/db');

  testConnection()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Serveur PetREST démarré sur http://localhost:${PORT}`);
      });
    })
    .catch(() => {
      console.error('Arrêt du serveur : base de données inaccessible.');
      process.exit(1);
    });
}

module.exports = app;
