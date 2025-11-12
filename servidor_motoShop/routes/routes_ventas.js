var express = require('express');
var ApiVentas = express.Router();


const  {postVentaController, getVentaController, getUltimaVentaController, getVentaConProductosController, postVentaProductosController, getTicketVentaController}  = require('../controllers/controller_ventas');

ApiVentas.get('/', getVentaController);

ApiVentas.post('/', postVentaController);

ApiVentas.get('/ultimaVenta', getUltimaVentaController);

ApiVentas.get('/ventaConProductos/:id', getVentaConProductosController);

ApiVentas.post('/ventaConProductos/:id', postVentaProductosController);

ApiVentas.get('/ticket/:id', getTicketVentaController);


module.exports = ApiVentas;