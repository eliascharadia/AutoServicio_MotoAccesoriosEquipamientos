var express = require('express');
var rutaUsuarios = express.Router();

const { postController, getController, putController, deleteController } = require('../../controllers/controllerUsuarios');



rutaUsuarios.get('/', getController);

module.exports = rutaUsuarios;