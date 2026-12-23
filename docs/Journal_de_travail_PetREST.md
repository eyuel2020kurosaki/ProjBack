# Journal de Travail : Projet Backend `PetREST`

## 1. Informations Générales

| Champ | Détail |
| :--- | :--- |
| **Établissement** | CPNV, Filière informatique, Rue de la Gare 14, 1450 Sainte-Croix |
| **Module / Projet** | Module 295 : Projet Backend (`PetREST`, API REST de gestion d'un refuge animalier) |
| **Classe** | SI-CA2a |
| **Mandante** | Violeta Seretan (`violeta.seretan@eduvaud.ch`) |
| **Mandataires (Binôme)** | **Taveeporn Matta** (`Joetyson1403`) et **Eyuel Worku** (`eyuel2020kurosaki`) |
| **Dépôt GitHub** | `https://github.com/eyuel2020kurosaki/ProjBack` |
| **Période de réalisation** | Du **04 novembre 2026** au **13 janvier 2027** (8 semaines de cours, 6 sprints) |
| **Dotation horaire** | **36 périodes (27h00) par personne** *(1 période = 45 min)*. Total binôme : **72 périodes (54h00)** |

---

## 2. Récapitulatif des Heures et Périodes par Membre

| Semaine | Date | Sprint | Taveeporn Matta | Eyuel Worku | Livrable / Jalon clé |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Semaine 1** | 04.11.2026 | Sprint 1 | 4 pér. (3h00) | 4 pér. (3h00) | Cahier des charges (PDF Teams) et dépôt GitHub |
| **Semaine 2** | 11.11.2026 | Sprint 1 | 4 pér. (3h00) | 4 pér. (3h00) | MCD v1.0 (PDF Teams) et lien GitHub |
| **Semaine 3** | 18.11.2026 | Sprint 2 | 4 pér. (3h00) | 4 pér. (3h00) | MLD `PetREST_MLD` v1.0 (PDF Teams) |
| **Semaine 4** | 25.11.2026 | Sprint 3 | 5 pér. (3h45) | 5 pér. (3h45) | Serveur Express, Pool MySQL, Auth JWT et Middleware |
| **Semaine 5 (S1)** | 03.12.2026 | Sprint 4 | 3 pér. (2h15) | 3 pér. (2h15) | Middleware global d'erreurs HTTP et structure CRUD |
| **Semaine 5 (S2)** | 09.12.2026 | Sprint 4 | 5 pér. (3h45) | 5 pér. (3h45) | CRUD complets (`enclosures`, `animals`, `staff`, `adoptions`) |
| **Semaine 6** | 16.12.2026 | Sprint 5 | 4 pér. (3h00) | 4 pér. (3h00) | Harmonisation JSON, CRUD tables réf. et tests d'intégration |
| **Semaine 7** | 23.12.2026 | Sprint 5 | 4 pér. (3h00) | 4 pér. (3h00) | Collection Postman officielle, doc API et revue CPNV |
| **Semaine 8** | 13.01.2027 | Sprint 6 | 3 pér. (2h15) | 3 pér. (2h15) | Recette finale, Release GitHub `v1.0` et Journal PDF |
| **TOTAL** | Cumul | **6 Sprints** | **36 pér. (27h00)** | **36 pér. (27h00)** | **72 périodes (54h00) pour le binôme** |

---

## 3. Détail Chronologique des Séances (Semaines 1 à 8)

### Semaine 1 : Mercredi 04.11.2026 (Sprint 1, Cadrage et initialisation)

* **Durée :** 4 périodes (3h00) par personne
* **Tâches réalisées :**
  * **Taveeporn Matta (4 pér. / 3h00) :** Définition du sujet **PetREST** (gestion d'un refuge animalier). Répartition des entités entre les deux membres (`staff`, `roles`, `enclosures` pour Taveeporn et `animals`, `species`, `adoption_statuses`, `adoption_requests`, `request_statuses` pour Eyuel). Rédaction du Cahier des charges et création des premières issues sur GitHub Projects.
  * **Eyuel Worku (4 pér. / 3h00) :** Création du dépôt GitHub `ProjBack` (`README.md`, `.gitignore`, branche `dev`). Mise en place des colonnes Agile sur GitHub Projects (Backlog, Todo, In progress, In review, Done) et dépôt PDF du Cahier des charges sur Teams.
* **Difficultés rencontrées :** Trouver un périmètre métier réaliste pour 27h par personne tout en respectant la règle d'au moins 4 entités principales réparties dans le groupe.
* **Solutions apportées :** Séparation du projet en deux parties équilibrées (Administration/Hébergement et Pensionnaires/Adoptions) avec 4 petites tables de référence pour éviter les doublons de texte.

---

### Semaine 2 : Mercredi 11.11.2026 (Sprint 1, Modélisation conceptuelle MCD)

* **Durée :** 4 périodes (3h00) par personne
* **Tâches réalisées :**
  * **Taveeporn Matta (4 pér. / 3h00) :** Création sur le MCD des entités `Personnel`, `Roles` et `Enclos` avec les associations `Posséder` (1,1 à 0,n) et `Héberger` (1,1 à 0,n), en suivant les conventions CPNV.
  * **Eyuel Worku (4 pér. / 3h00) :** Création des entités `Animaux`, `Espèces`, `StatutAdoption`, `DemandesAdoption` et `StatutDemande` avec leurs cardinalités. Ajout du cartouche (v1.0 du 11.11.2026) et remise du MCD en PDF avec le lien GitHub sur Teams.
* **Difficultés rencontrées :** Savoir s'il fallait garder les espèces, rôles et statuts en simples champs texte ou créer des entités séparées.
* **Solutions apportées :** Création d'entités dédiées (`Espèces`, `StatutAdoption`, `StatutDemande`, `Roles`) pour contrôler proprement les valeurs autorisées en base.

---

### Semaine 3 : Mercredi 18.11.2026 (Sprint 2, Modélisation logique MLD)

* **Durée :** 4 périodes (3h00) par personne
* **Tâches réalisées :**
  * **Taveeporn Matta (4 pér. / 3h00) :** Création sur MySQL Workbench des tables `roles`, `staff` (index `email_UNIQUE`, clé étrangère `fk_staff_roles_id`, `VARCHAR(255)` pour le hash `bcrypt`) et `enclosures`.
  * **Eyuel Worku (4 pér. / 3h00) :** Création des tables `species`, `adoption_statuses`, `animals`, `request_statuses` et `adoption_requests`. Harmonisation du nommage des clés étrangères (`fk_<table>_<cible>_id`) et export PDF de `PetREST_MLD` (v1.0 du 18.11.2026) déposé sur Teams.
* **Difficultés rencontrées :** Empêcher la suppression par erreur d'un enclos, d'une espèce ou d'un animal qui est encore lié à d'autres données.
* **Solutions apportées :** Utilisation de `ON DELETE RESTRICT` sur toutes les clés étrangères pour que MySQL bloque les suppressions incohérentes.

---

### Semaine 4 : Mercredi 25.11.2026 (Sprint 3, Serveur Express, Pool MySQL et Auth JWT)

* **Durée :** 5 périodes (3h45) par personne
* **Tâches réalisées :**
  * **Taveeporn Matta (5 pér. / 3h45) :**
    * Initialisation Node.js (`npm init`), installation des packages (`express`, `mysql2`, `dotenv`, `cors`, `bcrypt`, `jsonwebtoken`), mise en place de `src/app.js`, `.env.example` et de la route `GET /ping` (**Issue #9, PR #27**).
    * Développement de `POST /api/auth/register` (validation, email unique en `409`, hachage `bcrypt`) et `POST /api/auth/login` (vérification du mot de passe et génération du token JWT) (**PR #30**).
    * Création du middleware `src/middlewares/authMiddleware.js` pour vérifier le header `Authorization: Bearer <token>` avec `jwt.verify` (**Issue #15, PR #31**).
  * **Eyuel Worku (5 pér. / 3h45) :**
    * Préparation du dossier `sql/` et création de la base MySQL locale pour tester l'API (**Issue #12, PR #28**).
    * Mise en place du pool `mysql2/promise` dans `src/config/db.js` avec vérification des variables `.env` obligatoires et test de connexion au lancement (**PR #29**).
    * Revue de code et tests Postman sur l'inscription, le login et le blocage `401` sans token.
* **Difficultés rencontrées :**
  1. Le serveur Express démarrait même quand MySQL était coupé ou que le fichier `.env` était incomplet.
  2. Risque de renvoyer le hash du mot de passe dans la réponse JSON lors de l'inscription ou du login.
* **Solutions apportées :**
  1. Vérification des variables `.env` au chargement de `db.js` et appel à `testConnection()` avant `app.listen()`.
  2. Retour uniquement des champs non sensibles (`id`, `email`, `roles_id`) sans la colonne `password`.

---

### Semaine 5 (Séance 1) : Jeudi 03.12.2026 (Sprint 4, Gestion centralisée des erreurs HTTP)

* **Durée :** 3 périodes (2h15) par personne
* **Tâches réalisées :**
  * **Eyuel Worku (3 pér. / 2h15) :** Création de `src/middlewares/errorHandler.js` avec `notFound` (404 JSON) et le gestionnaire global d'erreurs (JSON mal formé en `400`, doublon MySQL `ER_DUP_ENTRY` en `409`, erreurs `4xx` et masquage des détails sur les erreurs `500`) (**Issue #16, PR #32**).
  * **Taveeporn Matta (3 pér. / 2h15) :** Mise au point des fonctions communes de validation (`httpError`, `parsePositiveInt`) et de l'organisation MVC (`models/`, `controllers/`, `routes/`) pour garder la même logique dans tous les futurs CRUD.
* **Difficultés rencontrées :** Quand on envoyait un JSON cassé dans Postman, Express renvoyait une erreur par défaut qui ne respectait pas le format JSON de notre API.
* **Solutions apportées :** Détection du cas `err.type === 'entity.parse.failed'` dans `errorHandler.js` pour toujours renvoyer un message JSON `400` clair sans faire planter le serveur.

---

### Semaine 5 (Séance 2) : Mercredi 09.12.2026 (Sprint 4, Développement des CRUD métiers)

* **Durée :** 5 périodes (3h45) par personne
* **Tâches réalisées :**
  * **Taveeporn Matta (5 pér. / 3h45) :**
    * CRUD complet `/api/animals` avec jointures `INNER JOIN` (`enclosureMaxCapacity`, `speciesName`, `adoptionStatusName`), vérification des clés étrangères avec `Promise.all`, ainsi que les routes `/api/species` et `/api/adoption-statuses` (**Issue #18, PR #34**).
    * CRUD protégé par JWT pour `/api/staff` et `/api/roles`, sans jamais renvoyer `password` et avec re-hachage `bcrypt` en cas de modification du mot de passe (**Issue #19, PR #35**).
  * **Eyuel Worku (5 pér. / 3h45) :**
    * Merge de `errorHandler` (**PR #32**) et CRUD complet `/api/enclosures` avec gestion de l'erreur `ER_ROW_IS_REFERENCED_2` en `409` (**PR #33**).
    * CRUD `/api/adoption-requests` (`POST` public pour déposer un dossier, `GET/PUT/DELETE` protégés par JWT pour les données personnelles, validation email/téléphone et fonction `isRealDate`) et `/api/request-statuses` (**Issue #20, PR #36**).
* **Difficultés rencontrées :**
  1. Modifier les infos d'un membre du staff avec `PUT /api/staff/:id` sans écraser son mot de passe quand le champ `password` n'est pas rempli.
  2. Empêcher un visiteur public de choisir lui-même le statut `"Acceptée"` sur sa demande d'adoption ou d'entrer une fausse date comme `2026-02-30`.
* **Solutions apportées :**
  1. Requête SQL conditionnelle qui ne re-hashe et ne met à jour `password` que si un nouveau mot de passe non vide est envoyé.
  2. Attribution automatique du premier statut côté serveur (`findDefaultRequestStatus`) et vérification de la date réelle en UTC avec `isRealDate()`.

---

### Semaine 6 : Mercredi 16.12.2026 (Sprint 5, Harmonisation JSON et tests d'intégration)

* **Durée :** 4 périodes (3h00) par personne
* **Tâches réalisées :**
  * **Eyuel Worku (4 pér. / 3h00) :** Ajout des routes `GET /:id`, `PUT /:id` et `DELETE /:id` sur les 4 tables de référence (`roles`, `species`, `adoption_statuses`, `request_statuses`). Harmonisation de toutes les réponses JSON (`{ status: "success", data }`), correction du format des dates SQL et création de `tests/PetREST_integration.postman_collection.json` (**Issue #21, PR #37**).
  * **Taveeporn Matta (4 pér. / 3h00) :** Relecture complète de la PR #37, passage des tests d'intégration sur MySQL (vérification des codes `400` sur clés étrangères absentes et `409` sur suppressions bloquées) et tests de non-régression sur toutes les routes.
* **Difficultés rencontrées :** `mysql2` transformait les colonnes MySQL `DATE` (`arrivalDate`, `requestDate`) en dates ISO UTC décalées d'un jour à cause du fuseau horaire local (`2026-11-30T23:00:00.000Z`).
* **Solutions apportées :** Utilisation de `DATE_FORMAT(colonne, '%Y-%m-%d')` directement dans les `SELECT` SQL pour récupérer la date exacte au format `YYYY-MM-DD`.

---

### Semaine 7 : Mercredi 23.12.2026 (Sprint 5, Collection Postman officielle et documentation API)

* **Durée :** 4 périodes (3h00) par personne
* **Tâches réalisées :**
  * **Taveeporn Matta (4 pér. / 3h00) :**
    * Création de `tests/PetREST.postman_environment.json` (`baseUrl = http://localhost:3000/api`) et de la collection complète `tests/PetREST.postman_collection.json` (5 dossiers + `Cleanup`, enregistrement auto de `{{token}}` au login, 84 requêtes et 183 tests couvrant `200`, `201`, `400`, `401`, `404`, `409`) (**Issue #22, PR #38**).
    * Rédaction de la documentation des 45 routes dans `README.md`, vérification des en-têtes CPNV et commentaires JSDoc sur les 30 fichiers `.js`, et mise au propre finale de `create_tables.sql` et `seed_data.sql` (**PR #39**).
  * **Eyuel Worku (4 pér. / 3h00) :**
    * Relecture et merge des PR #38 et #39, exécution complète du Collection Runner Postman après réimport propre des scripts SQL dans MySQL.
    * Rédaction et vérification commune du Journal de travail (contrôle des dates, des PR et du total des 36 périodes par personne) (**Issue #26**).
* **Difficultés rencontrées :**
  1. Relancer plusieurs fois "Run collection" dans Postman créait des erreurs `409` à cause des emails et noms uniques déjà présents en base.
  2. Les fichiers `create_tables.sql` et `seed_data.sql` étaient restés vides sur le dépôt depuis le Sprint 3.
* **Solutions apportées :**
  1. Utilisation d'un identifiant dynamique `{{runId}}` (`Date.now()`) au début du run et ajout d'un dossier `Cleanup` à la fin pour supprimer les données de test dans l'ordre inverse des clés étrangères.
  2. Écriture complète des deux scripts SQL selon le MLD avec en-têtes CPNV et comptes de test hashés avec `bcrypt`.

---

### Semaine 8 : Mercredi 13.01.2027 (Sprint 6, Recette finale, Release GitHub `v1.0` et clôture)

* **Durée :** 3 périodes (2h15) par personne
* **Tâches réalisées :**
  * **Taveeporn Matta (3 pér. / 2h15) :** Test complet du projet depuis une installation neuve (`git clone`, `npm install`, import des scripts SQL, configuration `.env`, exécution à 100 % des deux collections Postman) et relecture finale du `README.md`.
  * **Eyuel Worku (3 pér. / 2h15) :** Merge final de `dev` vers `main`, publication de la **Release GitHub `v1.0`** (livrable Semaine 8), fermeture des tâches sur GitHub Projects, export PDF final du Journal de travail et dépôt sur Teams (**Issue #26**).
* **Difficultés rencontrées :** S'assurer que l'enseignante puisse tester directement la Release `v1.0` avec Postman sans blocage lié à une table vide ou une variable manquante.
* **Solutions apportées :** Cohérence vérifiée entre `seed_data.sql` (rôle `id = 1` présent dès le départ), `.env.example`, l'environnement Postman `PetREST - Local` (`adminRoleId = 1`) et les étapes d'installation du `README.md`.

---

## 4. Bilan du Binôme

Tous les objectifs du cahier des charges ont été réalisés dans les **36 périodes (27h00) par personne** :
* **8 tables MySQL** conformes au MCD/MLD avec contraintes d'unicité et clés étrangères `ON DELETE RESTRICT`.
* **45 routes REST** couvrant tout le CRUD du projet, sécurisées par token JWT et hachage `bcrypt`, avec gestion centralisée des erreurs.
* **Tests et documentation complets** : en-têtes CPNV et commentaires JSDoc sur les 30 fichiers `.js` et les 2 scripts `.sql`, documentation détaillée dans `README.md` et validation automatisée sur Postman (84 requêtes et 183 tests).
