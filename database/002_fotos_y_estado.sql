-- Ejecutar una sola vez, después de schema.sql
USE inventory;
ALTER TABLE products ADD COLUMN image_name VARCHAR(100) NULL;
ALTER TABLE warehouses ADD COLUMN active BOOLEAN NOT NULL DEFAULT TRUE;
