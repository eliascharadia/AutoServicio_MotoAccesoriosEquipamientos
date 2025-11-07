const productoModel = require("../models/producto_bd_mysql");
const ventaModel = require("../models/venta_mysql");


const getController = async (request, response)=>{

    const productos = await productoModel.obtenerTodos();
    const scripts = [{src:"../javascripts/varios.js"},
                     {src:"../javascripts/manejoProductos.js"},];

    const styles = "../stylesheets/productosEstilos.css"
    const bandera = false;
    response.render("productos", {scripts: scripts, titulo:"Carrusel Productos",estilos: styles, productos : productos});
};


const getCarritoController = async (request, response)=>{

    const ventas = await ventaModel.obtenerTodos();
    // console.log(ventas);
    // const ventas = null;
    const scripts = [{src:"../javascripts/varios.js"},
                     {src:"../javascripts/carrito.js"},];

    const styles = "../stylesheets/carritoEstilo.css"
    
    response.render("carrito", {scripts: scripts, estilos: styles, titulo:"Carrito", venta: ventas, mostrarTicket: false});;              
};




// #####################################################################################
//  LOS CONTROLADORES DE ABAJO NO ESTAN SIENDO USADOS, SON PARA UN FUTURO
// #####################################################################################


const getNewPhotoController = async (request, response)=>{

    const scripts = [{src:"../javascripts/varios.js"},{src:"../javascripts/orm_mysql.js"}, {src:"../javascripts/alta_producto_fotos.js"}];
    const un_producto = null;
    
    response.render("formProducto", {scripts: scripts, titulo:"Agregar producto", un_producto});
};


const getOnePhotoController = async (request, response)=>{

    const codigo = request.params.codigo;
    const producto = await productoModel.obtenerUno(codigo);

    const scripts = [{src:"../javascripts/varios.js"},{src:"../javascripts/orm_mysql.js"}, {src:"../javascripts/modificar_producto_fotos.js"}];

    response.render("formProducto", {scripts: scripts, titulo:"Modificar producto", un_producto : producto});
};

const postController = async (request, response)=>{

    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};

    try {

        const file = request.file;
        const obj = JSON.parse(request.body.obj_producto);
        // console.log(file);
        
        if(await productoModel.agregar(obj, file)) {
            estado = 201;
            obj_resp.exito = true;
            obj_resp.mensaje = "Producto con foto agregado."
        }

    } catch (err) {
        estado = 500;
        obj_resp.mensaje += err.message;
    }
    finally{
        response.status(estado).json(obj_resp);
        console.log("entre");
    }
}

const putPhotoController = async (request, response)=>{

    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo modificar."};

    try {

        const file = request.file;
        const obj = JSON.parse(request.body.obj_producto);

        if(await productoModel.modificar(obj, file)) {
            estado = 201;
            obj_resp.exito = true;
            obj_resp.mensaje = "Producto con foto modificado."
        }

    } catch (err) {
        estado = 500;
        obj_resp.mensaje += err.message;
    }
    finally{
        response.status(estado).json(obj_resp);
    }
};

module.exports = {getController, postController, getNewPhotoController, putPhotoController, getOnePhotoController, getCarritoController};