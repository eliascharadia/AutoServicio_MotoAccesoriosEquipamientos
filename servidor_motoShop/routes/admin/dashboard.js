const express = require('express');

const ruta_dashboard = express.Router();

const {getController, postController, putController, getNewController, getOneController, deleteController, activateController} = require("../../controllers/controller_admin_bd_mysql");

const multer = require('multer');


const upload = multer({
    storage: multer.diskStorage({
                destination: "public/images/",
            })
});

const {verificarSession} = require("../../middlewares/verificar");

ruta_dashboard.get('/', verificarSession ,getController);

ruta_dashboard.get('/nuevo', verificarSession, getNewController);

ruta_dashboard.get('/:id', verificarSession, getOneController);

ruta_dashboard.post("/", verificarSession, upload.single("foto"), postController);

ruta_dashboard.put("/", verificarSession, upload.single("foto"), putController);

ruta_dashboard.delete("/:id", verificarSession, deleteController);

ruta_dashboard.put("/activar/:id", verificarSession, activateController);


module.exports = ruta_dashboard;

