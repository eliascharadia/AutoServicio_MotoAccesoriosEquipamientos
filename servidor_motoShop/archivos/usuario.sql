-- ======================================
-- Tabla: usuarios
-- ======================================

USE `motoshop`;

CREATE TABLE `usuarios` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `nombre` VARCHAR(50) NOT NULL,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `rol` ENUM('admin', 'cliente') DEFAULT 'cliente',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ======================================
-- Datos de ejemplo
-- (la contraseña debe ser encriptada con bcrypt desde el backend)
-- ======================================

INSERT INTO `usuarios` (`nombre`, `email`, `password`, `rol`)
VALUES
('Administrador', 'admin@motoshop.com', '$2b$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'admin'),
('Usuario Demo', 'cliente@motoshop.com', '$2b$10$xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', 'cliente');
