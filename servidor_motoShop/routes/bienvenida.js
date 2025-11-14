var express = require('express');
var rutaBienvenida = express.Router();

const {controllerRegistrarCliente, controllerObtenerClientePorNombre, controllerObtenerClientePorID, controllerCrearSesionCliente} = require('../controllers/controller_clientes')

const multer = require('multer');

const upload = multer({// donde se van a guardar los archivos fisicamente
        storage: multer.diskStorage({
                    destination: "public/fotos/",//carpeta donde se van a guardar las fotos
                })
    });

rutaBienvenida.get('/', function(req, res, next) {
    const scripts = [{src: "../javascripts/bienvenida.js"},{src: "../javascripts/varios.js"}]
  res.render('bienvenida', { titulo: 'Bievenida', estilos: "../stylesheets/bienvenidaEstilos.css", scripts: scripts});
});

rutaBienvenida.post('/', controllerRegistrarCliente);

rutaBienvenida.post('/verificandoCliente', controllerObtenerClientePorNombre);

rutaBienvenida.post('/clientePorID', controllerObtenerClientePorID);

rutaBienvenida.post('/loginCliente', controllerCrearSesionCliente);

rutaBienvenida.get('/logout', (req, res) => {

    req.session.destroy((err) => {
        if (err) {
            console.log("Error al cerrar sesión:", err);
            return res.redirect("/productos"); // vuelve si falla
        }

        res.clearCookie('connect.sid'); // limpia cookie de sesión
        res.redirect("/bienvenida");     // página a la que querés volver
    });

});


module.exports = rutaBienvenida;