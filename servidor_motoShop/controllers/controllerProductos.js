const Producto = require("../modules/productos")

const getController = async (request, response) => {
    const productosObj = await Producto.obtenerTodos();
    response.render('productos', {productos: productosObj});

};

module.exports = { getController };