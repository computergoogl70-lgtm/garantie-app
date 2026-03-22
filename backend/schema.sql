CREATE DATABASE IF NOT EXISTS warranty_db;
USE warranty_db;

CREATE TABLE IF NOT EXISTS warranties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    phone VARCHAR(50) NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    reference VARCHAR(100) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    avance DECIMAL(10, 2) DEFAULT 0.00,
    total DECIMAL(10, 2) NOT NULL,
    warranty_number VARCHAR(100) NOT NULL UNIQUE,
    duration_months INT NOT NULL DEFAULT 12,
    order_date DATE NOT NULL,
    receipt_number VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
