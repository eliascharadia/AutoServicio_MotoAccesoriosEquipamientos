const Usuario = require("../models/usuarios")

const getController = async (request, response) => {
    const usuarios = await Usuario.obtenerTodos();
    const scripts = [{src:"../javascripts/usuario.js"}];

    response.render('usuarios', { scripts: scripts, users: JSON.stringify(usuarios)});

};

module.exports = { getController };

// const getCarritoController = async (request, response)=>{

//     const ventas = await ventaModel.obtenerTodos();
//     // console.log(ventas);
//     // const ventas = null;
//     const scripts = [{src:"../javascripts/varios.js"},
//                      {src:"../javascripts/carrito.js"},];

//     const styles = "../stylesheets/carritoEstilo.css"
    
//     response.render("carrito", {scripts: scripts, estilos: styles, titulo:"Carrito", venta: ventas, mostrarTicket: false});;              
// };