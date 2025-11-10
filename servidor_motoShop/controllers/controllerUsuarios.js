const Usuario = require("../models/usuario_mysql")

const getController = async (request, response) => {
    const usuarios = await Usuario.obtenerTodos();
    const scripts = [{src:"../javascripts/varios.js"}, {src:"../javascripts/manejoLogin.js"}];

    response.render('login', { scripts: scripts, users: JSON.stringify(usuarios)});

};

module.exports = { getController };