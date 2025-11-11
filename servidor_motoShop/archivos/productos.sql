-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 11-11-2025 a las 04:02:26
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
  `nombre` varchar(120) NOT NULL,
  `descripcion` varchar(2000) NOT NULL,
  `precio` float NOT NULL,
  `path` varchar(50) NOT NULL,
  `tipo` varchar(30) NOT NULL,
  `stock` int(11) NOT NULL,
  `activo` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Volcado de datos para la tabla `productos`
--

INSERT INTO `productos` (`id`, `nombre`, `descripcion`, `precio`, `path`, `tipo`, `stock`, `activo`) VALUES
(1, 'Casco LS2 320 Stream Solid', 'El LS2 Stream Evo FF320 es un casco integral moderno diseñado para brindar máxima protección y confort. Su calota de HPTT combina ligereza y resistencia, mientras que su visor solar retráctil lo hace ideal para viajes urbanos y touring. Además, está pensado para quienes usan gafas, garantizando comodidad en cada trayecto.', 226.485, '/images/casco1.png', 'casco', 0, 0),
(2, 'Casco LS2 800 Storm Nerve', 'Es la fusión perfecta entre estilo y funcionalidad, un casco ideal para disfrutar recorriendo las calles de la ciudad o rutas y autopistas. El casco STORM está hecho de KPA que lo hace liviano y seguro, además tiene máxima ventilación gracias a sus amplias tomas de aire en la parte superior de la calota.', 393.029, '/images/casco2.png', 'casco', 10, 1),
(3, 'Casco LS2 320 Stream Evo Level', 'El LS2 Stream Evo FF320 es un casco integral moderno diseñado para brindar máxima protección y confort. Su calota de HPTT combina ligereza y resistencia, mientras que su visor solar retráctil lo hace ideal para viajes urbanos y touring. Además, está pensado para quienes usan gafas, garantizando comodidad en cada trayecto.', 243.887, '/images/casco3.webp', 'casco', 10, 1),
(4, 'Casco LS2 436 Pioneer Solid', 'Este Casco fue desarrollado para uso profesional en todo terreno, en colaboración con nuestros pilotos LS2 de Cross, Enduro y Supermotard Championship Series. Por sus prestaciones, es un casco ideal para disfrutar de la aventura todo terreno.', 353.168, '/images/casco4.webp', 'casco', 10, 1),
(5, 'Casco LS2 370 Easy Solid', 'Este casco ofrece una excelente relación precio / calidad y balancea muy bien las características de un casco integral con la comodidad de un casco modular.Diseñado para aquellos riders deportivos o de turismo, este es el casco para todo tipo de viajes gracias a sus características, que han sido desarrolladas con la mejor tecnología para garantizar la seguridad, protección y confort.', 260.94, '/images/casco5.webp', 'casco', 10, 1),
(6, 'Casco LS2 906 Advant Noir', 'Casco modular muy versátil con mentonera rebatible a 180º Perfecto para cualquier tipo de conducción y para todas las condiciones meteorológicas. Calota fabricada con nuestro material KPA para mayor ligereza y seguridad. Amplia visera anti rayas preparada para el sistema antivaho, Pinlock Max Vision, y visor solar interior.', 804.64, '/images/casco3.png', 'casco', 10, 1),
(7, 'Casco LS2 320 Stream Evo Impact Amarillo / Negro / Mate', 'El LS2 Stream Evo FF320 es un casco integral moderno diseñado para brindar máxima protección y confort. Su calota de HPTT combina ligereza y resistencia, mientras que su visor solar retráctil lo hace ideal para viajes urbanos y touring. Además, está pensado para quienes usan gafas, garantizando comodidad en cada trayecto.', 243.887, '/images/casco4.png', 'casco', 10, 1),
(8, 'Campera LS2 Narvik Hombre Negra', 'Campera LS2 Narvik ha sido diseñada para cubrir todas las estaciones y para ofrecer una protección y un rendimiento climáticos óptimos para un confort ideal. Un nuevo enfoque en prendas de protección avanzadas para la conducción en cualquier condición meteorológica. La chaqueta cuenta con amplios paneles de ventilación en el pecho, la espalda y los brazos para un control climático eficaz. Todas las protecciones son removibles para facilitar su limpieza.', 489.139, '/images/indumentaria1.webp', 'indumentaria', 10, 1),
(9, 'CCampera LS2 Sepang Hombre Negro / Rojo', 'Esta Campera fue diseñada para la comodidad durante todo el día, es una campera de cordura que se adapta a las condiciones de otoño, invierno y primavera; y es perfecta para quienes no quieren pagar por múltiples camperas, asegurando comodidad y protección homologada.', 243.138, '/images/indumentaria1.png', 'indumentaria', 10, 1),
(10, 'Campera LS2 Scout Hombre Negro / Gris', 'La Campera SCOUT 4 estaciones de LS2 , es la campera más versátil para salir a la ruta. La membrana impermeable e interior térmico desmontables; y sus grandes paneles de mesh que mejoran el flujo de aire en condiciones más cálidas, logran que puedas adaptar la campera a todas las estaciones y clima que se presente en tu camino. Todas las protecciones son removibles para facilitar su limpieza.', 481.089, '/images/indumentaria2.webp', 'indumentaria', 0, 0),
(11, 'Campera LS2 Gallant Hombre Negro', 'La campera GALLANT puede llevarte a cualquier parte, desde viajes alrededor del mundo hasta el brutal Rally Dakar. Su carácter utilitario es insuperable, comenzando con su exterior de cordura resistente a la abrasión, su membrana resistente al agua y respirable garantizan un viaje confortable y su interior térmico desmontable expande su uso incluso en condiciones más frías. Ofrece una ventilación increíble sobre sus brazos y cuerpo, que promueve activamente el flujo de aire. Con muchas opciones de almacenamiento la Gallant abre el camino para su próxima aventura, dentro y fuera de la carretera. Incluyen tecnología de protección contra impactos en espalda, codos y hombros con certificación europea EN1621-1:2012, Level 1 detalles reflectivos y sistema de acople con el pantalón Chart de LS2 Cordura.', 559.016, '/images/indumentaria3.webp', 'indumentaria', 10, 1),
(12, 'Campera LS2 Scout Mujer Negro / Gris', 'La Campera SCOUT MUJER 4 estaciones de LS2 , es la campera más versátil para salir a la ruta. La membrana impermeable e interior térmico desmontables; y sus grandes paneles de mesh que mejoran el flujo de aire en condiciones más cálidas, logran que puedas adaptar la campera a todas las estaciones y clima que se presente en tu camino. Todas las protecciones son removibles para facilitar su limpieza.', 446.726, '/images/indumentaria4.webp', 'indumentaria', 10, 1),
(13, 'Campera LS2 Apollo Hombre Negro / Gris', 'La Campera Apollo de LS2 es la aliada ideal para los motociclistas que buscan protección, versatilidad y confort en cualquier estación del año. Fabricada con tejido laminado de 3 capas y equipada con un forro térmico desmontable, ofrece un rendimiento superior frente a la lluvia, el viento y el frío. Sus paneles de ventilación con cierres magnéticos FidLock® aseguran una excelente transpirabilidad, mientras que las protecciones CE garantizan la máxima seguridad en la conducción.', 963, '/images/indumentaria2.png', 'indumentaria', 10, 1);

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
