-- Magnus Database Schema (MySQL 8.x / MariaDB 10.6+)

CREATE DATABASE IF NOT EXISTS magnus_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE magnus_db;

CREATE TABLE IF NOT EXISTS employees (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  mobile_number VARCHAR(20) NOT NULL,
  date_of_birth DATE NULL,
  gender ENUM('Male', 'Female', 'Other') NOT NULL DEFAULT 'Male',
  address TEXT NULL,
  country VARCHAR(100) NULL,
  city VARCHAR(100) NULL,
  is_other_city TINYINT(1) NOT NULL DEFAULT 0,
  skills JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_employees_email (email),
  KEY idx_employees_name (first_name, last_name),
  KEY idx_employees_mobile (mobile_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS images (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  image_name VARCHAR(200) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  stored_name VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_type VARCHAR(100) NOT NULL,
  file_size INT UNSIGNED NOT NULL DEFAULT 0,
  uploaded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_images_stored_name (stored_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
