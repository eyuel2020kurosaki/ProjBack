-- ============================================================================
-- Fichier     : create_tables.sql
-- Projet      : PetREST
-- Auteurs     : Taveeporn Matta / Eyuel Worku
-- Création    : 25.11.2026
-- Modifié le  : 23.12.2026
-- Version     : 1.0
-- Description : Script DDL de création de la base de données MySQL `petrest`
--               et de ses 8 tables selon le MLD validé (PetREST_MLD).
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `petrest`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `petrest`;

-- Suppression dans l'ordre inverse des dépendances (clés étrangères)
DROP TABLE IF EXISTS `adoption_requests`;
DROP TABLE IF EXISTS `animals`;
DROP TABLE IF EXISTS `staff`;
DROP TABLE IF EXISTS `request_statuses`;
DROP TABLE IF EXISTS `enclosures`;
DROP TABLE IF EXISTS `adoption_statuses`;
DROP TABLE IF EXISTS `species`;
DROP TABLE IF EXISTS `roles`;

-- ----------------------------------------------------------------------------
-- 1. Table `roles` : rôles attribués aux membres du personnel
-- ----------------------------------------------------------------------------
CREATE TABLE `roles` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `name_UNIQUE` (`name` ASC)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 2. Table `staff` : comptes du personnel du refuge (authentification JWT)
-- ----------------------------------------------------------------------------
CREATE TABLE `staff` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `lastname` VARCHAR(100) NOT NULL,
  `firstname` VARCHAR(100) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `roles_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `email_UNIQUE` (`email` ASC),
  INDEX `fk_staff_roles_id` (`roles_id` ASC),
  CONSTRAINT `fk_staff_roles_id`
    FOREIGN KEY (`roles_id`)
    REFERENCES `roles` (`id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 3. Table `species` : espèces animales accueillies par le refuge
-- ----------------------------------------------------------------------------
CREATE TABLE `species` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `name_UNIQUE` (`name` ASC)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 4. Table `adoption_statuses` : statuts d'adoption d'un animal
-- ----------------------------------------------------------------------------
CREATE TABLE `adoption_statuses` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `name_UNIQUE` (`name` ASC)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 5. Table `enclosures` : enclos d'hébergement du refuge
-- ----------------------------------------------------------------------------
CREATE TABLE `enclosures` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `maxCapacity` INT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 6. Table `animals` : pensionnaires accueillis au refuge
-- ----------------------------------------------------------------------------
CREATE TABLE `animals` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `approxAge` INT NOT NULL,
  `arrivalDate` DATE NOT NULL,
  `enclosures_id` INT NOT NULL,
  `species_id` INT NOT NULL,
  `adoption_statuses_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_animals_enclosures_id` (`enclosures_id` ASC),
  INDEX `fk_animals_species_id` (`species_id` ASC),
  INDEX `fk_animals_adoption_statuses_id` (`adoption_statuses_id` ASC),
  CONSTRAINT `fk_animals_enclosures_id`
    FOREIGN KEY (`enclosures_id`)
    REFERENCES `enclosures` (`id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT `fk_animals_species_id`
    FOREIGN KEY (`species_id`)
    REFERENCES `species` (`id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT `fk_animals_adoption_statuses_id`
    FOREIGN KEY (`adoption_statuses_id`)
    REFERENCES `adoption_statuses` (`id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 7. Table `request_statuses` : statuts de traitement des demandes d'adoption
-- ----------------------------------------------------------------------------
CREATE TABLE `request_statuses` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE INDEX `name_UNIQUE` (`name` ASC)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;

-- ----------------------------------------------------------------------------
-- 8. Table `adoption_requests` : dossiers de demande d'adoption déposés
-- ----------------------------------------------------------------------------
CREATE TABLE `adoption_requests` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `adopterName` VARCHAR(150) NOT NULL,
  `phone` VARCHAR(45) NOT NULL,
  `contactEmail` VARCHAR(255) NOT NULL,
  `requestDate` DATE NOT NULL,
  `request_statuses_id` INT NOT NULL,
  `animals_id` INT NOT NULL,
  PRIMARY KEY (`id`),
  INDEX `fk_adoption_requests_request_statuses_id` (`request_statuses_id` ASC),
  INDEX `fk_adoption_requests_animals_id` (`animals_id` ASC),
  CONSTRAINT `fk_adoption_requests_request_statuses_id`
    FOREIGN KEY (`request_statuses_id`)
    REFERENCES `request_statuses` (`id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE,
  CONSTRAINT `fk_adoption_requests_animals_id`
    FOREIGN KEY (`animals_id`)
    REFERENCES `animals` (`id`)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4 COLLATE = utf8mb4_unicode_ci;
