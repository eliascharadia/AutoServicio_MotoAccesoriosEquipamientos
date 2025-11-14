const productoModel = require("../models/producto_bd_mysql");

const getController = async (request, response)=>{

     const productos = await productoModel.obtenerTodos();
     const scripts = [{src:"../javascripts/varios.js"}, {src:"../javascripts/manejoDashboard.js"}];

     const styles = "../stylesheets/dashboardEstilo.css";

    response.render("dashboard", {scripts: scripts,  titulo:"Listado de Productos",estilos: styles, prod_obj_array : productos});
};

const getNewPhotoController = async (request, response)=>{

    const scripts = [{src:"../../javascripts/varios.js"}, {src:"../../javascripts/alta_producto.js"}];
    const styles = "../../stylesheets/formProducto.css";
    const un_producto = null;
    
    response.render("formProducto", {scripts: scripts, titulo:"Agregar producto", estilos: styles, un_producto});
};

const postController = async (request, response)=>{

    let estado = 200;
    const obj_resp = {"exito":false, "mensaje":"No se pudo agregar."};

    try {

        const file = request.file;
        const obj = JSON.parse(request.body.obj_producto);
        console.log(JSON.stringify(file) + request.body.obj_producto)
        
        // if(await productoModel.agregar(obj, file)) {
        //     estado = 201;
        //     obj_resp.exito = true;
        //     obj_resp.mensaje = "Producto agregado."
        // }

    } catch (err) {
        estado = 500;
        obj_resp.mensaje += err.message;
    }
    finally{
        response.status(estado).json(obj_resp);
        // console.log("entre");
    }
}
// #####################################################################################
//  LOS CONTROLADORES DE ABAJO NO ESTAN SIENDO USADOS, SON PARA UN FUTURO
// #####################################################################################

/*


const getOnePhotoController = async (request, response)=>{

    const codigo = request.params.codigo;
    const producto = await productoModel.obtenerUno(codigo);

    const scripts = [{src:"../javascripts/varios.js"},{src:"../javascripts/orm_mysql.js"}, {src:"../javascripts/modificar_producto_fotos.js"}];

    response.render("formProducto", {scripts: scripts, titulo:"Modificar producto", un_producto : producto});
};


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
*/
module.exports = {getController, getNewPhotoController, postController};