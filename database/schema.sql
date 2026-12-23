CREATE DATABASE inventory;
USE inventory;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sku VARCHAR(40) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE warehouses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE stock (
  product_id INT NOT NULL,
  warehouse_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 0 CHECK (quantity >= 0),
  PRIMARY KEY (product_id, warehouse_id),
  FOREIGN KEY (product_id) REFERENCES products(id),
  FOREIGN KEY (warehouse_id) REFERENCES warehouses(id)
);

CREATE TABLE movements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('PURCHASE','SALE') NOT NULL,
  warehouse_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (warehouse_id) REFERENCES warehouses(id)
);

CREATE TABLE movement_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  movement_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  unit_price DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (movement_id) REFERENCES movements(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);

-- Datos de prueba
INSERT INTO products (sku, name, price) VALUES ('P001', 'Teclado', 120.00);
INSERT INTO warehouses (name) VALUES ('Principal');
INSERT INTO stock VALUES (1, 1, 10);