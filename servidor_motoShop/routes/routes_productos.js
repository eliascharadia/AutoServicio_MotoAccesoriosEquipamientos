var express = require('express');
var rutaProductos = express.Router();

const multer = require('multer');

const upload = multer({// donde se van a guardar los archivos fisicamente
        storage: multer.diskStorage({
                    destination: "public/fotos/",//carpeta donde se van a guardar las fotos
                })
    });


const { postController, getController, putController, deleteController, getCarritoController } = require('../controllers/controller_bd_mysql');



rutaProductos.get('/', getController);

rutaProductos.get('/carrito', getCarritoController);



module.exports = rutaProductos;