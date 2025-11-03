
//const PATH_ARCHIVO = "./archivos/productos.json";

const fs = require('fs');
const mine = require('mime-types');

const db = require('./db');

class Producto {


    static async obtenerTodos() {

        let retorno = {};

        // if(fs.existsSync(PATH_ARCHIVO)){
        //     const data = fs.readFileSync(PATH_ARCHIVO);
        //     retorno = JSON.parse(data);
        // }

        [retorno] = await db.query("SELECT * FROM `productos`");

        return retorno;
    }

    static async obtenerUno(id) {

        let retorno = {};

        [retorno] = await db.query("SELECT * FROM `productos` WHERE `id` = ?", [id]);

        return retorno[0];
    }

    static async agregar(obj_producto, file){
        let rta = true;

        try {

            let extension = mime.extension(file.mimetype);
            let path = file.destination + obj_producto.codigo + "." + extension;

            obj_producto.path = path.split("public/")[1];

            fs.renameSync(file.path, path);

            //db
            await db.query("INSERT INTO `productos`(`id`, `nombre`, `descripcion`, `precio`, `path`, `tipo`, `stock`) VALUES (?, ?, ?, ?, ?, ?, ?)",
                [obj_producto.id, obj_producto.nombre, obj_producto.descripcion, obj_producto.precio, obj_producto.path, obj_producto.tipo]);
            
        }
        catch(err){
            rta = false;
        }

        return rta;
    }
    

};

module.exports = Producto;