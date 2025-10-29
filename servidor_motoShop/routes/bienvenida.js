var express = require('express');
var rutaBienvenida = express.Router();



const multer = require('multer');

const upload = multer({// donde se van a guardar los archivos fisicamente
        storage: multer.diskStorage({
                    destination: "public/fotos/",//carpeta donde se van a guardar las fotos
                })
    });


const { postController, getController, putController, deleteController } = require('../controllers/controllerProductos');





rutaBienvenida.get('/', function(req, res, next) {
  res.render('bienvenida', { titulo: 'Bievenida' });
});


rutaBienvenida.get('/productos', getController);

module.exports = rutaBienvenida;