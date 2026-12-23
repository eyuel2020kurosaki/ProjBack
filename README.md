# PetREST — API de Gestion pour un Refuge pour Animaux

API RESTful développée dans le cadre du **Projet Backend (Module 295)** au **CPNV** (Sainte-Croix, classe SI-CA2a).

Ce backend complet et sécurisé permet de gérer l'accueil des animaux au sein d'un refuge, le contrôle des capacités d'hébergement, le suivi du personnel et des rôles, ainsi que le traitement des demandes d'adoption.

---

## Sommaire

1. [Équipe & Stack Technique](#1-équipe--stack-technique)
2. [Architecture du Dépôt](#2-architecture-du-dépôt)
3. [Installation & Démarrage](#3-installation--démarrage)
4. [Conventions d'API, Authentification & Erreurs](#4-conventions-dapi-authentification--erreurs)
5. [Documentation Complète des Endpoints](#5-documentation-complète-des-endpoints)
   - [Santé du serveur (`/ping`)](#51-santé-du-serveur)
   - [Authentification (`/api/auth`)](#52-authentification--apiauth)
   - [Rôles (`/api/roles`)](#53-rôles--apiroles)
   - [Personnel (`/api/staff`)](#54-personnel--apistaff)
   - [Enclos (`/api/enclosures`)](#55-enclos--apienclosures)
   - [Espèces (`/api/species`)](#56-espèces--apispecies)
   - [Statuts d'adoption (`/api/adoption-statuses`)](#57-statuts-dadoption--apiadoption-statuses)
   - [Animaux (`/api/animals`)](#58-animaux--apianimals)
   - [Statuts de demande (`/api/request-statuses`)](#59-statuts-de-demande--apirequest-statuses)
   - [Demandes d'adoption (`/api/adoption-requests`)](#510-demandes-dadoption--apiadoption-requests)
6. [Collections & Environnement Postman (`tests/`)](#6-collections--environnement-postman-tests)

---

## 1. Équipe & Stack Technique

### Équipe de Développement (Binôme SI-CA2a)
* **Taveeporn Matta** : entités `staff`, `roles` (comptes & authentification JWT) et `enclosures` (gestion des enclos).
* **Eyuel Worku** : entités `animals`, `species`, `adoption_statuses` (pensionnaires) et `adoption_requests`, `request_statuses` (dossiers de candidature).

### Stack Technique
* **Environnement d'exécution :** Node.js (CommonJS)
* **Framework Web :** Express.js (`^5.3.0`)
* **Base de Données :** MySQL (`mysql2/promise` avec pool de connexions)
* **Sécurité :** Authentification par jeton JWT (`jsonwebtoken`), hachage des mots de passe (`bcrypt`), CORS (`cors`), variables d'environnement (`dotenv`)
* **Tests & Recette :** Postman (collection officielle + collection d'intégration + environnement local)

---

## 2. Architecture du Dépôt

Tous les fichiers `.js` et `.sql` respectent le standard d'en-tête CPNV et sont documentés via JSDoc.

```text
PetREST/
├── sql/
│   ├── create_tables.sql                         # Script DDL complet (base petrest + 8 tables du MLD)
│   └── seed_data.sql                             # Jeu d'essai initial (rôles, staff, enclos, animaux, demandes)
├── src/
│   ├── config/
│   │   └── db.js                                 # Pool MySQL (mysql2/promise) et validation du .env
│   ├── controllers/                              # Logique métier et validation des entrées HTTP
│   │   ├── adoptionRequestController.js
│   │   ├── adoptionStatusController.js
│   │   ├── animalController.js
│   │   ├── authController.js
│   │   ├── enclosureController.js
│   │   ├── requestStatusController.js
│   │   ├── roleController.js
│   │   ├── speciesController.js
│   │   └── staffController.js
│   ├── middlewares/
│   │   ├── authMiddleware.js                     # Vérification du header Authorization: Bearer <token>
│   │   └── errorHandler.js                       # Gestionnaire 404 et middleware global d'erreurs JSON
│   ├── models/                                   # Requêtes SQL paramétrées (couche d'accès aux données)
│   │   ├── adoptionRequestModel.js
│   │   ├── adoptionStatusModel.js
│   │   ├── animalModel.js
│   │   ├── enclosureModel.js
│   │   ├── requestStatusModel.js
│   │   ├── roleModel.js
│   │   ├── speciesModel.js
│   │   └── staffModel.js
│   ├── routes/                                   # Routeurs Express par ressource
│   │   ├── adoptionRequestRoutes.js
│   │   ├── adoptionStatusRoutes.js
│   │   ├── animalRoutes.js
│   │   ├── authRoutes.js
│   │   ├── enclosureRoutes.js
│   │   ├── requestStatusRoutes.js
│   │   ├── roleRoutes.js
│   │   ├── speciesRoutes.js
│   │   └── staffRoutes.js
│   └── app.js                                    # Point d'entrée Express et montage des routes
├── tests/
│   ├── PetREST.postman_collection.json           # Collection Postman officielle complète (succès & erreurs)
│   ├── PetREST.postman_environment.json          # Environnement Postman local (baseUrl, token auto, IDs)
│   └── PetREST_integration.postman_collection.json # Collection de tests d'intégration relationnels (FK 400 / 409)
├── .env.example                                  # Gabarit des variables d'environnement
├── .gitignore
├── package.json
└── README.md
```

---

## 3. Installation & Démarrage

### Prérequis
* **Node.js** >= 18
* **MySQL** >= 8.0 en cours d'exécution

### Étapes d'installation

1. **Installer les dépendances Node.js :**
   ```bash
   npm install
   ```

2. **Initialiser la base de données MySQL :**
   Exécutez les scripts situés dans `sql/` dans MySQL Workbench ou en ligne de commande :
   ```bash
   mysql -u root -p < sql/create_tables.sql
   mysql -u root -p < sql/seed_data.sql
   ```
   > Comptes de démonstration créés par `seed_data.sql` :
   > - `taveeporn.matta@petrest.ch` / `Admin1234!` (`roles_id = 1`, Administrateur)
   > - `eyuel.worku@petrest.ch` / `Admin1234!` (`roles_id = 2`, Soigneur)

3. **Configurer les variables d'environnement :**
   Copiez `.env.example` vers `.env` et adaptez vos identifiants MySQL et votre clé JWT :
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=votre_mot_de_passe
   DB_NAME=petrest
   DB_CONNECTION_LIMIT=10
   JWT_SECRET=remplacer_par_une_cle_secrete_robuste
   JWT_EXPIRES_IN=24h
   ```

4. **Lancer le serveur :**
   ```bash
   npm start
   ```
   Le serveur vérifie d'abord la connexion MySQL puis écoute sur `http://localhost:3000`.

---

## 4. Conventions d'API, Authentification & Erreurs

### Headers requis
* **Routes avec corps JSON (`POST`, `PUT`) :** `Content-Type: application/json`
* **Routes protégées (`Privé`) :** `Authorization: Bearer <token_jwt>` (obtenu via `POST /api/auth/login`)

### Format harmonisé des réponses JSON
* **Succès (`200`, `201`) :**
  ```json
  {
    "status": "success",
    "message": "Message optionnel de confirmation.",
    "data": {}
  }
  ```
* **Erreur (`400`, `401`, `404`, `409`, `500`) :**
  ```json
  {
    "status": "error",
    "message": "Description claire de l'erreur."
  }
  ```

### Codes de retour HTTP utilisés
| Code | Signification dans PetREST |
| :--- | :--- |
| `200 OK` | Lecture, modification ou suppression effectuée avec succès |
| `201 Created` | Nouvelle ressource créée en base de données |
| `400 Bad Request` | JSON mal formé, champ requis manquant/invalide ou clé étrangère inexistante |
| `401 Unauthorized` | Header `Authorization: Bearer` manquant, token invalide/expiré ou identifiants erronés |
| `404 Not Found` | Route inconnue ou identifiant `:id` introuvable en base |
| `409 Conflict` | Doublon sur un champ unique (`email`, `name`) ou suppression impossible d'une ressource référencée (`ON DELETE RESTRICT`) |
| `500 Internal Server Error` | Erreur serveur inattendue (capturée sans arrêt du serveur) |

---

## 5. Documentation Complète des Endpoints

URL de base du serveur : `http://localhost:3000` (préfixe API : `/api`).

---

### 5.1 Santé du serveur

| Méthode | URL | Accès | Headers requis | Codes de retour |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/ping` | Public | Aucun | `200` |

**Réponse `200` :**
```json
{ "status": "success", "message": "pong" }
```

---

### 5.2 Authentification — `/api/auth`

| Méthode | URL | Accès | Headers requis | Codes de retour |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | `Content-Type: application/json` | `201`, `400`, `409`, `500` |
| `POST` | `/api/auth/login` | Public | `Content-Type: application/json` | `200`, `400`, `401`, `500` |

#### `POST /api/auth/register`
* **Corps JSON attendu :**
  ```json
  {
    "lastname": "Matta",
    "firstname": "Taveeporn",
    "email": "taveeporn@petrest.ch",
    "password": "Password123!",
    "roles_id": 1
  }
  ```
* **Réponse `201` :** retourne le membre créé **sans le mot de passe** (`{ id, lastname, firstname, email, roles_id }`).

#### `POST /api/auth/login`
* **Corps JSON attendu :**
  ```json
  {
    "email": "taveeporn@petrest.ch",
    "password": "Password123!"
  }
  ```
* **Réponse `200` :**
  ```json
  {
    "status": "success",
    "message": "Connexion réussie.",
    "data": {
      "token": "<jwt_signe>",
      "user": { "id": 1, "email": "taveeporn@petrest.ch", "roles_id": 1 }
    }
  }
  ```

---

### 5.3 Rôles — `/api/roles`

Toutes les routes `/api/roles` exigent le header `Authorization: Bearer <token>`.

| Méthode | URL | Accès | Headers requis | Codes de retour |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/roles` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `401` |
| `GET` | `/api/roles/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404` |
| `POST` | `/api/roles` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `201`, `400`, `401`, `409` |
| `PUT` | `/api/roles/:id` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `200`, `400`, `401`, `404`, `409` |
| `DELETE` | `/api/roles/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404`, `409` |

* **Corps JSON attendu (`POST` et `PUT`) :**
  ```json
  { "name": "Soigneur" }
  ```
  *Contrainte : chaîne non vide de 50 caractères maximum, unique (`409` si doublon, `409` à la suppression si attribué à un membre du personnel).*

---

### 5.4 Personnel — `/api/staff`

Toutes les routes `/api/staff` exigent le header `Authorization: Bearer <token>`. Le champ `password` n'est **jamais** exposé dans les réponses JSON.

| Méthode | URL | Accès | Headers requis | Codes de retour |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/staff` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `401` |
| `GET` | `/api/staff/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404` |
| `PUT` | `/api/staff/:id` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `200`, `400`, `401`, `404`, `409` |
| `DELETE` | `/api/staff/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404`, `409` |

* **Données retournées (`GET /` et `GET /:id`) :** jointure avec `roles` (`id`, `lastname`, `firstname`, `email`, `roles_id`, `roleName`).
* **Corps JSON attendu (`PUT /api/staff/:id`) :**
  ```json
  {
    "lastname": "Matta",
    "firstname": "Taveeporn",
    "email": "taveeporn@petrest.ch",
    "password": "NouveauPasswordOptionnel123!",
    "roles_id": 1
  }
  ```
  *Note : `password` est optionnel dans `PUT` ; s'il est fourni et non vide, il est automatiquement re-haché avec `bcrypt`.*

---

### 5.5 Enclos — `/api/enclosures`

| Méthode | URL | Accès | Headers requis | Codes de retour |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/enclosures` | Public | Aucun | `200` |
| `GET` | `/api/enclosures/:id` | Public | Aucun | `200`, `400`, `404` |
| `POST` | `/api/enclosures` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `201`, `400`, `401` |
| `PUT` | `/api/enclosures/:id` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `200`, `400`, `401`, `404` |
| `DELETE` | `/api/enclosures/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404`, `409` |

* **Corps JSON attendu (`POST` et `PUT`) :**
  ```json
  { "maxCapacity": 6 }
  ```
  *Contrainte : `maxCapacity` entier strictement supérieur à `0`. La suppression renvoie `409` si des animaux occupent encore l'enclos.*

---

### 5.6 Espèces — `/api/species`

| Méthode | URL | Accès | Headers requis | Codes de retour |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/species` | Public | Aucun | `200` |
| `GET` | `/api/species/:id` | Public | Aucun | `200`, `400`, `404` |
| `POST` | `/api/species` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `201`, `400`, `401`, `409` |
| `PUT` | `/api/species/:id` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `200`, `400`, `401`, `404`, `409` |
| `DELETE` | `/api/species/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404`, `409` |

* **Corps JSON attendu (`POST` et `PUT`) :**
  ```json
  { "name": "Chien" }
  ```
  *Contrainte : chaîne non vide `<= 50` caractères, unique (`409` si doublon ou si liée à un animal lors du `DELETE`).*

---

### 5.7 Statuts d'adoption — `/api/adoption-statuses`

| Méthode | URL | Accès | Headers requis | Codes de retour |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/adoption-statuses` | Public | Aucun | `200` |
| `GET` | `/api/adoption-statuses/:id` | Public | Aucun | `200`, `400`, `404` |
| `POST` | `/api/adoption-statuses` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `201`, `400`, `401`, `409` |
| `PUT` | `/api/adoption-statuses/:id` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `200`, `400`, `401`, `404`, `409` |
| `DELETE` | `/api/adoption-statuses/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404`, `409` |

* **Corps JSON attendu (`POST` et `PUT`) :**
  ```json
  { "name": "Disponible" }
  ```
  *Contrainte : chaîne non vide `<= 50` caractères, unique (`409` si doublon ou si utilisée par un animal lors du `DELETE`).*

---

### 5.8 Animaux — `/api/animals`

Les lectures `GET` effectuent des jointures `INNER JOIN` avec `enclosures`, `species` et `adoption_statuses` pour renvoyer directement `enclosureMaxCapacity`, `speciesName` et `adoptionStatusName`.

| Méthode | URL | Accès | Headers requis | Codes de retour |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/animals` | Public | Aucun | `200` |
| `GET` | `/api/animals/:id` | Public | Aucun | `200`, `400`, `404` |
| `POST` | `/api/animals` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `201`, `400`, `401` |
| `PUT` | `/api/animals/:id` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `200`, `400`, `401`, `404` |
| `DELETE` | `/api/animals/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404`, `409` |

* **Corps JSON attendu (`POST` et `PUT`) :**
  ```json
  {
    "name": "Rex",
    "approxAge": 3,
    "arrivalDate": "2026-12-01",
    "enclosures_id": 1,
    "species_id": 1,
    "adoption_statuses_id": 1
  }
  ```
* **Exemple d'objet retourné (`data`) :**
  ```json
  {
    "id": 1,
    "name": "Rex",
    "approxAge": 3,
    "arrivalDate": "2026-12-01",
    "enclosures_id": 1,
    "enclosureMaxCapacity": 5,
    "species_id": 1,
    "speciesName": "Chien",
    "adoption_statuses_id": 1,
    "adoptionStatusName": "Disponible"
  }
  ```
  *Contraintes : `name` `<= 100` car., `approxAge` entier `>= 0`, `arrivalDate` au format `YYYY-MM-DD`, clés étrangères existantes (`400` sinon). `DELETE` renvoie `409` si l'animal possède une demande d'adoption.*

---

### 5.9 Statuts de demande — `/api/request-statuses`

| Méthode | URL | Accès | Headers requis | Codes de retour |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/request-statuses` | Public | Aucun | `200` |
| `GET` | `/api/request-statuses/:id` | Public | Aucun | `200`, `400`, `404` |
| `POST` | `/api/request-statuses` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `201`, `400`, `401`, `409` |
| `PUT` | `/api/request-statuses/:id` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `200`, `400`, `401`, `404`, `409` |
| `DELETE` | `/api/request-statuses/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404`, `409` |

* **Corps JSON attendu (`POST` et `PUT`) :**
  ```json
  { "name": "En attente" }
  ```
  *Note : le premier statut enregistré (plus petit `id`) sert de statut initial automatique lors du dépôt public d'une demande d'adoption.*

---

### 5.10 Demandes d'adoption — `/api/adoption-requests`

Le dépôt d'une demande (`POST`) est **public** pour les adoptants ; la consultation, le changement de statut et la suppression sont **privés (JWT)** car ils manipulent des données personnelles.

| Méthode | URL | Accès | Headers requis | Codes de retour |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/adoption-requests` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `401` |
| `GET` | `/api/adoption-requests/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404` |
| `POST` | `/api/adoption-requests` | Public | `Content-Type: application/json` | `201`, `400`, `409` |
| `PUT` | `/api/adoption-requests/:id` | Privé (JWT) | `Authorization`, `Content-Type: application/json` | `200`, `400`, `401`, `404` |
| `DELETE` | `/api/adoption-requests/:id` | Privé (JWT) | `Authorization: Bearer <token>` | `200`, `400`, `401`, `404` |

* **Corps JSON attendu (`POST /api/adoption-requests`) :**
  ```json
  {
    "adopterName": "Jean Dupont",
    "phone": "+41 79 123 45 67",
    "contactEmail": "jean.dupont@example.ch",
    "requestDate": "2026-12-23",
    "animals_id": 1
  }
  ```
  *Le statut initial (`request_statuses_id`) est attribué automatiquement par le serveur (`409` si la table `request_statuses` est vide).*
* **Corps JSON attendu (`PUT /api/adoption-requests/:id`) :**
  ```json
  { "request_statuses_id": 2 }
  ```
* **Données retournées (`GET`, `POST`, `PUT`) :** inclut `requestStatusName` et `animalName` par jointure SQL.

---

## 6. Collections & Environnement Postman (`tests/`)

Le dossier `tests/` regroupe les fichiers permettant de tester automatiquement ou manuellement toute l'API dans **Postman** :

### Fichiers disponibles

1. **`tests/PetREST.postman_environment.json` (`PetREST - Local`)**
   * Définit `baseUrl` = `http://localhost:3000/api` et `adminRoleId` = `1`.
   * Contient la variable secrète `{{token}}` (remplie automatiquement lors de l'exécution de `POST /auth/login`) ainsi que les variables d'identifiants dynamiques (`staffId`, `roleId`, `enclosureId`, `speciesId`, `adoptionStatusId`, `animalId`, `requestStatusId`, `requestId`, etc.).

2. **`tests/PetREST.postman_collection.json` (`PetREST - Collection Officielle (Succès & Erreurs)`)**
   * Collection complète de **84 requêtes (183 assertions automatisées)** organisée en **5 dossiers** :
     1. **`Auth`** : inscription, erreurs de validation/doublon, connexion avec script sauvegardant automatiquement `{{token}}`, mauvais identifiants (`401`) et route inconnue (`404`).
     2. **`Staff & Roles`** : CRUD complet sur `/roles` et `/staff`, vérification systématique de l'absence du champ `password`, tests `401`, `400` et `404`.
     3. **`Enclosures`** : CRUD complet sur `/enclosures` et tests d'erreurs (`401`, `400`, `404`).
     4. **`Animals & Species`** : CRUD complet sur `/species`, `/adoption-statuses` et `/animals` (vérification des jointures `speciesName`, `adoptionStatusName`, `enclosureMaxCapacity` + tests `401`, `400`, `404`).
     5. **`Adoption Requests`** : CRUD complet sur `/request-statuses` et `/adoption-requests` + sous-dossier **`Cleanup (Nettoyage fin de run)`** qui supprime dans l'ordre inverse des clés étrangères toutes les ressources créées pendant le test.

3. **`tests/PetREST_integration.postman_collection.json` (`PetREST - Tests d'intégration`)**
   * Collection ciblée sur l'intégrité référentielle MySQL à travers l'API : rejet `400` sur toutes les clés étrangères inexistantes, blocage `409` (`ON DELETE RESTRICT`) lors de la suppression de parents référencés et nettoyage final.

### Procédure d'exécution dans Postman

1. Démarrez MySQL et le serveur Express (`npm start`), en vous assurant qu'un rôle d'ID `1` existe dans la table `roles` (créé par `sql/seed_data.sql`).
2. Dans Postman, cliquez sur **Import** et importez :
   * `tests/PetREST.postman_environment.json`
   * `tests/PetREST.postman_collection.json` *(et/ou `PetREST_integration.postman_collection.json`)*
3. Sélectionnez l'environnement **`PetREST - Local`** dans le menu déroulant en haut à droite.
4. Ouvrez le menu `...` de **`PetREST - Collection Officielle (Succès & Erreurs)`** → **Run collection** → **Run PetREST...** :
   * Le compte de test est créé, `POST /auth/login` enregistre `{{token}}`, tous les cas `200 / 201 / 400 / 401 / 404 / 409` sont vérifiés, puis le dossier `Cleanup` remet la base dans son état initial.
