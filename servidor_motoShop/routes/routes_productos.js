var express = require('express');
var rutaProductos = express.Router();

const multer = require('multer');

const upload = multer({// donde se van a guardar los archivos fisicamente
        storage: multer.diskStorage({
                    destination: "public/fotos/",//carpeta donde se van a guardar las fotos
                })
    });


const { postController, getController,getCarritoController, actualizarStockController, getControlleraTodos } = require('../controllers/controller_bd_mysql');
const {verificarCliente} = require("../middlewares/verificar");



rutaProductos.get('/', verificarCliente,getController);

rutaProductos.get('/carrito',verificarCliente, getCarritoController);


rutaProductos.patch('/:id', actualizarStockController);

rutaProductos.get('/todos', verificarCliente,getControlleraTodos);



module.exports = rutaProductos;