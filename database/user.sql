-- Usuario de la aplicación con permisos limitados. Cambia la clave.
CREATE USER 'inventory_app'@'localhost' IDENTIFIED BY 'cambia_esta_clave';
GRANT SELECT, INSERT, UPDATE ON inventory.* TO 'inventory_app'@'localhost';
