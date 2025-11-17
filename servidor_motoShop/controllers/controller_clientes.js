const ClienteModel = require("../models/cliente_mysql");



/**
 * La función `controllerRegistrarCliente` se encarga de registrar un nuevo cliente
 * y enviar una respuesta indicando si la operación fue exitosa o si ocurrió un error.
 * @param request - El parámetro `request` contiene la información de la solicitud HTTP que realiza el cliente,
 * como el cuerpo de la petición, los encabezados o los parámetros. En este caso, se usa para obtener los datos del cliente a registrar.
 * @param response - El parámetro `response` se utiliza para enviar la respuesta al cliente.
 * Incluye un código de estado y un objeto JSON con información sobre el éxito o fallo del registro del nuevo cliente.
 */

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
          obj_resp.data = { id: nuevoCliente.id, nombreUsuario: nuevoCliente.nombreUsuario };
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


/**
 * La función `controllerObtenerClientePorNombre` es una función asíncrona que busca un cliente por su nombre
 * y devuelve una respuesta indicando si la operación fue exitosa o si ocurrió un error.
 * @param request - El parámetro `request` contiene la información de la solicitud HTTP que llega al servidor.
 * En este caso, se espera que incluya una propiedad `nombreCliente` en el cuerpo de la petición.
 * @param response - El parámetro `response` se usa para enviar la respuesta al cliente.
 * Aquí envía un JSON con un código de estado, un mensaje, un indicador de éxito y los datos del cliente si se encontraron.
 */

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
          obj_resp.data = { id: clienteRegistrado.id, nombreUsuario: clienteRegistrado.nombreUsuario };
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


/**
 * La función `controllerObtenerClientePorID` es una función asíncrona que obtiene un cliente por su ID
 * y devuelve una respuesta indicando si la operación fue exitosa o si ocurrió un error.
 * @param request - El parámetro `request` representa la solicitud HTTP enviada al servidor.
 * Incluye información como encabezados, cuerpo, parámetros y cadenas de consulta.
 * En esta función, se utiliza para obtener el ID del cliente que se desea buscar.
 * @param response - El parámetro `response` se utiliza para enviar la respuesta al cliente.
 * La respuesta incluye un código de estado y un objeto JSON con información sobre
 * si se pudo obtener el cliente por ID o si ocurrió un error.
 */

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
          obj_resp.data = { nombreUsuario: clienteRegistrado.nombreUsuario };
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

/**
 * La función `controllerCrearSesionCliente` se encarga de crear una sesión para un cliente,
 * obteniendo su información y guardándola en el objeto de sesión.
 * @param request - El parámetro `request` contiene la información de la solicitud HTTP que llega al servidor,
 * como el cuerpo, los encabezados y los parámetros. En este caso, se usa para acceder a `request.body`,
 * donde llegan los datos enviados por el cliente.
 * @param response - El parámetro `response` se utiliza para enviar la respuesta al cliente.
 * Aquí se devuelve una respuesta en formato JSON con el estado de la operación y una URL a la que el cliente debe ser redirigido.
 * @returns La función devuelve un objeto JSON donde `ok` es `true` y `redirect` apunta a `"http://localhost:3000/productos"`.
 */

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