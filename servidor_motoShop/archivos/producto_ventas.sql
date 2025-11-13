
-- ======================================
-- Tabla: productos_ventas
-- ======================================



USE `motoshop`;

CREATE TABLE `productos_ventas` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `ventaId` INT(11) NOT NULL,
  `productoId` INT(11) NOT NULL,
  `cantidad` INT(11) NOT NULL DEFAULT 1,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`ventaId`) REFERENCES `ventas`(`id`)
    ON UPDATE CASCADE
    ON DELETE CASCADE,
  FOREIGN KEY (`productoId`) REFERENCES `productos`(`id`)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
