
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

    

};

module.exports = Producto;