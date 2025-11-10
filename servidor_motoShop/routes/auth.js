const express = require('express');

const rutas = express.Router();

const controlador = require("../controllers/authController");

//mostrar vistas
rutas.get('/login', controlador.mostrarLogin);
rutas.get('/registro', controlador.mostrarRegistro); //--> FALTA Vista de registro

//generan el logueo y registro
rutas.post('/registro', controlador.registrar);
rutas.post('/login', controlador.login);

rutas.get('/logout', controlador.logout); // va servir para cerrar sesion

module.exports = rutas;