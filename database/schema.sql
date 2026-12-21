-- ECOCITY demo schema for MySQL 8+
CREATE DATABASE IF NOT EXISTS ecocity_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ecocity_db;

CREATE TABLE roles (
  role_id INT AUTO_INCREMENT PRIMARY KEY,
  role_name VARCHAR(30) NOT NULL UNIQUE,
  description VARCHAR(200) NOT NULL
) ENGINE=InnoDB;

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  role_id INT NOT NULL,
  full_name VARCHAR(80) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles(role_id)
) ENGINE=InnoDB;

CREATE TABLE activities (
  activity_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL UNIQUE,
  category VARCHAR(30) NOT NULL,
  capacity INT NOT NULL DEFAULT 20 CHECK (capacity BETWEEN 1 AND 500),
  activity_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'Planifikuar'
    CHECK (status IN ('Planifikuar','Aktiv','Përfunduar'))
) ENGINE=InnoDB;

CREATE TABLE registrations (
  registration_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  activity_id INT NOT NULL,
  registration_date DATE NOT NULL DEFAULT (CURRENT_DATE),
  status VARCHAR(20) NOT NULL DEFAULT 'Në pritje'
    CHECK (status IN ('Aktiv','Në pritje','Anuluar')),
  CONSTRAINT uq_user_activity UNIQUE (user_id, activity_id),
  CONSTRAINT fk_reg_user FOREIGN KEY (user_id) REFERENCES users(user_id),
  CONSTRAINT fk_reg_activity FOREIGN KEY (activity_id) REFERENCES activities(activity_id)
) ENGINE=InnoDB;
