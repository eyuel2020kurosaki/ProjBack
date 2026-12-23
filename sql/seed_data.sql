-- ============================================================================
-- Fichier     : seed_data.sql
-- Projet      : PetREST
-- Auteurs     : Taveeporn Matta / Eyuel Worku
-- Création    : 25.11.2026
-- Modifié le  : 23.12.2026
-- Version     : 1.0
-- Description : Jeu de données initial (DML) permettant de tester l'API
--               PetREST immédiatement après l'exécution de create_tables.sql.
-- ============================================================================

USE `petrest`;

-- 1. Rôles du personnel (id 1 = Administrateur, utilisé par défaut dans Postman)
INSERT INTO `roles` (`id`, `name`) VALUES
  (1, 'Administrateur'),
  (2, 'Soigneur'),
  (3, 'Bénévole');

-- 2. Comptes du personnel (mot de passe en clair des deux comptes : Admin1234!)
INSERT INTO `staff` (`id`, `lastname`, `firstname`, `email`, `password`, `roles_id`) VALUES
  (1, 'Matta', 'Taveeporn', 'taveeporn.matta@petrest.ch', '$2b$10$kH/hI9rrCqUVtp.I1HsLZOywX68DaWWbIks9J.FNMBduOvtxAKBrG', 1),
  (2, 'Worku', 'Eyuel', 'eyuel.worku@petrest.ch', '$2b$10$kH/hI9rrCqUVtp.I1HsLZOywX68DaWWbIks9J.FNMBduOvtxAKBrG', 2);

-- 3. Espèces animales
INSERT INTO `species` (`id`, `name`) VALUES
  (1, 'Chien'),
  (2, 'Chat'),
  (3, 'Lapin');

-- 4. Statuts d'adoption des animaux
INSERT INTO `adoption_statuses` (`id`, `name`) VALUES
  (1, 'Disponible'),
  (2, 'En cours d''adoption'),
  (3, 'Adopté');

-- 5. Enclos d'hébergement
INSERT INTO `enclosures` (`id`, `maxCapacity`) VALUES
  (1, 5),
  (2, 8),
  (3, 4);

-- 6. Animaux accueillis au refuge
INSERT INTO `animals` (`id`, `name`, `approxAge`, `arrivalDate`, `enclosures_id`, `species_id`, `adoption_statuses_id`) VALUES
  (1, 'Rex', 3, '2026-11-10', 1, 1, 1),
  (2, 'Milo', 2, '2026-11-18', 2, 2, 1),
  (3, 'Luna', 1, '2026-12-02', 3, 3, 2);

-- 7. Statuts des demandes d'adoption (le 1er statut = statut attribué par défaut)
INSERT INTO `request_statuses` (`id`, `name`) VALUES
  (1, 'En attente'),
  (2, 'Acceptée'),
  (3, 'Refusée');

-- 8. Demandes d'adoption
INSERT INTO `adoption_requests` (`id`, `adopterName`, `phone`, `contactEmail`, `requestDate`, `request_statuses_id`, `animals_id`) VALUES
  (1, 'Sophie Martin', '+41 79 456 78 90', 'sophie.martin@example.ch', '2026-12-05', 1, 1),
  (2, 'Lucas Bernard', '+41 78 321 65 40', 'lucas.bernard@example.ch', '2026-12-12', 2, 3);
