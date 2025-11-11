const ventaModel = require("../models/venta_mysql");
const ProductoVentaModel = require("../models/producto_ventas_mysql")

const postVentaController = async (request, response)=>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};


    try {

        
        const obj = request.body;

        const nuevaVenta = await ventaModel.agregar(obj);
      

        if (nuevaVenta) {
          estado = 201;
          obj_resp.exito = true;
          obj_resp.mensaje = "Se ha registrado la venta exitosamente.";
          obj_resp.data = { id: nuevaVenta.id }; // ✅ devolvemos el id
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

const postVentaProductosController = async (request, response)=>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};


    try {

        
        const obj = request.body;
        console.log("estoy afuera")
        if(await ProductoVentaModel.agregar(obj)) {
            console.log("estoy adentro")
            estado = 201;
            obj_resp.exito = true;
            obj_resp.mensaje = "Se ha registrado la venta exitosamente."
        }

    } catch (err) {
        estado = 500;
        obj_resp.mensaje += err.message;
        console.log(err.message);
    }
    finally{
        response.status(estado).json(obj_resp);
    }
}



const getUltimaVentaController = async (request, response) =>{
    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo obtener."};
    try {
        const ventas = await ventaModel.obtenerTodos();
        if (ventas){
            obj_resp.exito = true;
            obj_resp.mensaje = "Se obtuvo perfectamente"
            obj_resp.data = ventas.at(-1);
        }
    } catch (error) {
        estado = 500;
        obj_resp.mensaje += error.message;
    }finally{
        response.status(estado).json(obj_resp);
    }
}

const getVentaController = async (request, response) =>{

    
    
    const scripts = [{src:"../javascripts/varios.js"},
                     {src:"../javascripts/ticket.js"},];

    const styles = "../stylesheets/carritoEstilo.css"
    
    response.render("ventasticket", {scripts: scripts, estilos: styles, titulo:"Ticket"});
   
}





const getVentaConProductosController = async (req, res) => {
  let estado = 200;
  const obj_resp = { exito: false, mensaje: "No se pudo obtener la venta." };

  try {
    const { id } = req.params; 

    const venta = await ventaModel.obtenerVentasConProductos(id);

    if (venta) {
      obj_resp.exito = true;
      obj_resp.mensaje = "Venta obtenida correctamente.";
      obj_resp.data = venta;
    } else {
      obj_resp.mensaje = "No existe la venta con ese ID.";
    }

  } catch (err) {
    console.error("Error al obtener venta con productos:", err);
    estado = 500;
    obj_resp.mensaje += " " + err.message;
  } finally {
    res.status(estado).json(obj_resp);
  }

};


module.exports = {postVentaController, getVentaController, getVentaConProductosController, getUltimaVentaController, postVentaProductosController};