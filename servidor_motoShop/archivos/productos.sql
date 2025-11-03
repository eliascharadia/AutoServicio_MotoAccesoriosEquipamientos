-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 31-10-2025 a las 15:15:06
-- Versión del servidor: 10.4.25-MariaDB
-- Versión de PHP: 8.1.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `motoshop`
--
CREATE DATABASE IF NOT EXISTS `motoshop` DEFAULT CHARACTER SET utf8 COLLATE utf8_general_ci;
USE `productos`;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `descripcion` varchar(80) NOT NULL,
  `precio` float NOT NULL,
  `path` varchar(50) NOT NULL,
  `tipo` varchar(30) NOT NULL,
  `stock` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `path`, `tipo`, `stock`) VALUES
(1, 'Casco LS2 320 Stream Solid', 'El LS2 Stream Evo FF320 es un casco integral moderno diseñado para brindar máxim', 226.485, '/images/casco1.png', 'casco', 10),
(2, 'Casco LS2 800 Storm Nerve', 'Es la fusión perfecta entre estilo y funcionalidad, un casco ideal para disfruta', 393.029, '/images/casco2.png', 'casco', 10),
(3, 'Casco LS2 320 Stream Evo Level', 'El LS2 Stream Evo FF320 es un casco integral moderno diseñado para brindar máxim', 243.887, '/images/casco3.webp', 'casco', 10),
(4, 'Casco LS2 436 Pioneer Solid', 'Este Casco fue desarrollado para uso profesional en todo terreno, en colaboració', 353.168, '/images/casco4.webp', 'casco', 10),
(5, 'Casco LS2 370 Easy Solid', 'Este casco ofrece una excelente relación precio / calidad y balancea muy bien la', 260.94, '/images/casco5.webp', 'casco', 10),
(6, 'Casco LS2 906 Advant Noir', 'Casco modular muy versátil con mentonera rebatible a 180º Perfecto para cualquie', 804.64, '/images/casco3.png', 'casco', 10),
(7, 'Casco LS2 320 Stream Evo Impact Amarillo / Negro /', 'El LS2 Stream Evo FF320 es un casco integral moderno diseñado para brindar máxim', 243.887, '/images/casco4.png', 'casco', 10),
(8, 'Campera LS2 Narvik Hombre Negra', 'Campera LS2 Narvik ha sido diseñada para cubrir todas las estaciones y para ofre', 489.139, '/images/indumentaria1.webp', 'indumentaria', 10),
(9, 'CCampera LS2 Sepang Hombre Negro / Rojo', 'Esta Campera fue diseñada para la comodidad durante todo el día, es una campera ', 243.138, '/images/indumentaria1.png', 'indumentaria', 10),
(10, 'Campera LS2 Scout Hombre Negro / Gris', 'La Campera SCOUT 4 estaciones de LS2 , es la campera más versátil para salir a l', 481.089, '/images/indumentaria2.webp', 'indumentaria', 10),
(11, 'Campera LS2 Gallant Hombre Negro', 'La campera GALLANT puede llevarte a cualquier parte, desde viajes alrededor del ', 559.016, '/images/indumentaria3.webp', 'indumentaria', 10),
(12, 'Campera LS2 Scout Mujer Negro / Gris', 'La Campera SCOUT MUJER 4 estaciones de LS2 , es la campera más versátil para sal', 446.726, '/images/indumentaria4.webp', 'indumentaria', 10),
(13, 'Campera LS2 Apollo Hombre Negro / Gris', 'La Campera Apollo de LS2 es la aliada ideal para los motociclistas que buscan pr', 963, '/images/indumentaria2.png', 'indumentaria', 10);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
