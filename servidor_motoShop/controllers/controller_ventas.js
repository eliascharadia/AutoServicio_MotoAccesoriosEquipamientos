const ventaModel = require("../models/venta_mysql");


const postVentaController = async (request, response)=>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};


    try {

        
        const obj = request.body;

        if(await ventaModel.agregar(obj)) {
            estado = 201;
            obj_resp.exito = true;
            obj_resp.mensaje = "Se ha registrado la venta exitosamente."
        }

    } catch (err) {
        estado = 500;
        obj_resp.mensaje += err.message;
    }
    finally{
        response.status(estado).json(obj_resp);
    }
}


const getVentaController = async (request, response) =>{

    const ventas = await ventaModel.obtenerTodos();
    // console.log(ventas);
    const scripts = [{src:"../javascripts/varios.js"},
                     {src:"../javascripts/carrito.js"},];

    const styles = "../stylesheets/carritoEstilo.css"
    
    response.render("carrito", {scripts: scripts, estilos: styles, titulo:"Carrito", venta: ventas.at(-1), mostrarTicket: true});

}

module.exports = {postVentaController, getVentaController};