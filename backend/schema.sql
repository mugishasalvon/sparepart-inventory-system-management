CREATE DATABASE IF NOT EXISTS spare_parts_db;
USE spare_parts_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS spare_part (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(100),
  quantity INT DEFAULT 0,
  unit_price DECIMAL(10,2) DEFAULT 0,
  total_price DECIMAL(10,2) GENERATED ALWAYS AS (quantity * unit_price) STORED
);

CREATE TABLE IF NOT EXISTS stock_in (
  id INT AUTO_INCREMENT PRIMARY KEY,
  spare_part_id INT NOT NULL,
  stock_in_quantity INT NOT NULL,
  stock_in_date DATE NOT NULL,
  FOREIGN KEY (spare_part_id) REFERENCES spare_part(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS stock_out (
  id INT AUTO_INCREMENT PRIMARY KEY,
  spare_part_id INT NOT NULL,
  stock_out_quantity INT NOT NULL,
  stock_out_unit_price DECIMAL(10,2) NOT NULL,
  stock_out_total_price DECIMAL(10,2) GENERATED ALWAYS AS (stock_out_quantity * stock_out_unit_price) STORED,
  stock_out_date DATE NOT NULL,
  FOREIGN KEY (spare_part_id) REFERENCES spare_part(id) ON DELETE CASCADE
);
