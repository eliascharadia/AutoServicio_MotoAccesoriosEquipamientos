const Producto = require("../models/producto_bd_mysql")

const getController = async (request, response) => {
    const productosObj = await Producto.obtenerTodos();
    response.render('productos', {productos: productosObj});

};

module.exports = { getController };