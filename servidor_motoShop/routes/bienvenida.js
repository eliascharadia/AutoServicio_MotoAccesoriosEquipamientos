var express = require('express');
var rutaBienvenida = express.Router();

const {controllerRegistrarCliente, controllerObtenerClientePorNombre, controllerObtenerClientePorID} = require('../controllers/controller_clientes')

const multer = require('multer');

const upload = multer({// donde se van a guardar los archivos fisicamente
        storage: multer.diskStorage({
                    destination: "public/fotos/",//carpeta donde se van a guardar las fotos
                })
    });

rutaBienvenida.get('/', function(req, res, next) {
  res.render('bienvenida', { titulo: 'Bievenida' });
});

rutaBienvenida.post('/', controllerRegistrarCliente);

rutaBienvenida.post('/verificandoCliente', controllerObtenerClientePorNombre);

rutaBienvenida.post('/clientePorID', controllerObtenerClientePorID);


module.exports = rutaBienvenida;