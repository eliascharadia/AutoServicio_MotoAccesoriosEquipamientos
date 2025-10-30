
const PATH_ARCHIVO = "./archivos/productos.json";

const fs = require('fs');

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


};

module.exports = Producto;