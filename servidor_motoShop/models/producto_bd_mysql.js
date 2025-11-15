
const ProductoORM = require('./producto_orm_mysql');

const fs = require('fs');
const mime = require('mime-types');
const path = require("path");

class Producto {


    static async obtenerTodos() { 

        return await ProductoORM.findAll();
    }

    static async agregar(obj_producto, file) {

        let rta = true;

        try {
            // let extension = mime.extension(file.mimetype);
            // let path = file.destination + obj_producto.codigo + "." + extension;
            // obj_producto.path = path.split("public/")[1];
            // fs.renameSync(file.path, path);

            console.log("Iniciando agregar producto...");

            // Creo el producto para obtener el ID
            const nuevoProducto = await ProductoORM.create({
                nombre: obj_producto.nombre,
                descripcion: obj_producto.descripcion,
                precio: obj_producto.precio,
                path: "temp", // solo de manera temporal
                tipo: obj_producto.tipo,
                stock: obj_producto.stock,
                activo: 1
            });

            console.log("Producto creado con ID:", nuevoProducto.id);

            // genero el path con el ID real
            const extension = mime.extension(file.mimetype);
            const pathCompleto = file.destination + nuevoProducto.tipo + nuevoProducto.id + "." + extension;
            const pathPublico = "/images/" + nuevoProducto.tipo + nuevoProducto.id + "." + extension;

            console.log("Renombrando archivo......");
            fs.renameSync(file.path, pathCompleto);

            // actualizo el producto con el path correcto
            await ProductoORM.update(
                { path: pathPublico },
                { where: { id: nuevoProducto.id } }
            );

            console.log("Producto agregado exitosamente...");
            return true;
        }
        catch(err){
            console.log(err.message);
            rta = false;
        }

        return rta;
    }
   
    static async modificar(obj_producto, file) {

        let rta = true;

        try {

            let extension = mime.extension(file.mimetype);
            let path = file.destination + obj_producto.codigo + "." + extension;

            obj_producto.path = path.split("public/")[1];

            fs.renameSync(file.path, path);

            await ProductoORM.update(
                {
                    marca: obj_producto.marca,
                    precio: obj_producto.precio,
                    path: obj_producto.path
                },
                {
                    where: 
                    {
                        codigo: obj_producto.codigo
                    }
                }
            );
        }
        catch(err){
            console.log(err.message);
            rta = false;
        }

        return rta;
    }

    static async eliminar(obj_producto) {

        let rta = true;

        try {

            const producto_delete = await Producto.obtenerUno(obj_producto.codigo);

            if (producto_delete){
                await ProductoORM.destroy({
                    where:{
                        codigo: obj_producto.codigo
                    }
                });

                let path_foto = "public/" + producto_delete.path;

                fs.unlinkSync(path_foto);
            }
        
        
        }
        catch(err){
            console.log(err.message);
            rta = false;
        }

        return rta;
    }

    static async obtenerUno(codigo) { 

       return await ProductoORM.findByPk(codigo);
    }
}


module.exports = Producto;