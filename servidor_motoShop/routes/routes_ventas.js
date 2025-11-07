var express = require('express');
var ApiVentas = express.Router();


const  {postVentaController, getVentaController}  = require('../controllers/controller_ventas');

ApiVentas.get('/', getVentaController);

ApiVentas.post('/', postVentaController);


module.exports = ApiVentas;