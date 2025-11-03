const Usuario = require("../models/usuarios")

const getController = async (request, response) => {
    const usuarios = await Usuario.obtenerTodos();

    response.render('usuarios', {users: JSON.stringify(usuarios)});

};

module.exports = { getController };