const express = require('express');

const ruta_dashboard = express.Router();

const {getController, postController, putPhotoController, getNewController, getOnePhotoController, deleteController} = require("../../controllers/controller_admin_bd_mysql");

const multer = require('multer');


const upload = multer({
    storage: multer.diskStorage({
                destination: "public/images/",
            })
});

const {verificarSession} = require("../../middlewares/verificar");

ruta_dashboard.get('/', verificarSession ,getController);

ruta_dashboard.get('/nuevo', verificarSession, getNewController);

// ruta_dashboard.get('/:codigo', getOnePhotoController);

ruta_dashboard.post("/", verificarSession, upload.single("foto"), postController);

// ruta_dashboard.put("/", upload.single("foto"), putPhotoController);

ruta_dashboard.delete("/:id", verificarSession, deleteController);


module.exports = ruta_dashboard;

