const ClienteModel = require("../models/cliente_mysql");



const controllerRegistrarCliente = async (request, response)=>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};


    try {

        
        const obj = request.body;

        const nuevoCliente = await ClienteModel.agregar(obj);
      

        if (nuevoCliente) {
          estado = 201;
          obj_resp.exito = true;
          obj_resp.mensaje = "Se ha registrado al cliente exitosamente.";
          obj_resp.data = { id: nuevoCliente.id, nombreUsuario: nuevoCliente.nombreUsuario }; // ✅ devolvemos el id
        } else {
          obj_resp.mensaje = "No se pudo crear la venta.";
        }

    } catch (err) {
        estado = 500;
        obj_resp.mensaje += err.message;
    }
    finally{
        response.status(estado).json(obj_resp);
    }
}


const controllerObtenerClientePorNombre = async (request, response)=>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};


    try {

        
        const { nombreCliente } = request.body;

        const clienteRegistrado = await ClienteModel.obtenerPorNombre(nombreCliente);
       
      

        if (clienteRegistrado) {
          estado = 201;
          obj_resp.exito = true;
          obj_resp.mensaje = "Se obtuvo al cliente exitosamente.";
          obj_resp.data = { id: clienteRegistrado.id, nombreUsuario: clienteRegistrado.nombreUsuario }; // ✅ devolvemos el id
        } else {
          obj_resp.mensaje = "No existe el cliente";
        }

    } catch (err) {
        estado = 500;
        obj_resp.mensaje += err.message;
    }
    finally{
        response.status(estado).json(obj_resp);
    }
}


const controllerObtenerClientePorID = async (request, response)=>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};


    try {

        
        const { idCliente } = request.body;

        const clienteRegistrado = await ClienteModel.obtenerUno(idCliente);
      

        if (clienteRegistrado) {
          estado = 201;
          obj_resp.exito = true;
          obj_resp.mensaje = "Se obtuvo al cliente exitosamente.";
          obj_resp.data = { nombreUsuario: clienteRegistrado.nombreUsuario }; // ✅ devolvemos el id
        } else {
          obj_resp.mensaje = "No se pudo crear la venta.";
        }

    } catch (err) {
        estado = 500;
        obj_resp.mensaje += err.message;
    }
    finally{
        response.status(estado).json(obj_resp);
    }
}

const controllerCrearSesionCliente = async (request, response)=>{

    try {
        
        const { nombreUsuario } = request.body;

        const cliente = await ClienteModel.obtenerPorNombre( nombreUsuario );

        

        request.session.cliente = {
                                    id: cliente.id,
                                    nombreUsuario: cliente.nombreUsuario
                                };

        return response.json({ ok: true, redirect: "http://localhost:3000/productos" });

    } catch (error) {
        console.log(error.message);
    }
};

module.exports = {controllerRegistrarCliente, controllerObtenerClientePorNombre, controllerObtenerClientePorID, controllerCrearSesionCliente}