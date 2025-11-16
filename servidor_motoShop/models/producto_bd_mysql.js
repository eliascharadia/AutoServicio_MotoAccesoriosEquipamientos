
const ProductoORM = require('./producto_orm_mysql');

const fs = require('fs');
const mime = require('mime-types');
const path = require("path");

class Producto {

    static async obtenerTodos() { 

        return await ProductoORM.findAll();
    }

    static async obtenerTodosActivos() { 

        return await ProductoORM.findAll({where: {activo: 1}});
    }

    static async agregar(obj_producto, file) {

        let rta = true;

        try {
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

            let datosActualizar = {
                nombre: obj_producto.nombre, 
                descripcion: obj_producto.descripcion,
                precio: obj_producto.precio, 
                tipo: obj_producto.tipo,
                stock: obj_producto.stock
            };

            // Verificar si se subió un archivo nuevo
            if (file) {
                console.log("Procesando nuevo archivo:", file.filename);
                // MISMA LOGICA de path que en agregar
                const extension = mime.extension(file.mimetype);
                const pathCompleto = file.destination + obj_producto.tipo + obj_producto.id + "." + extension;
                const pathPublico = "/images/" + obj_producto.tipo + obj_producto.id + "." + extension;

                console.log("Renombrando archivo a:", pathCompleto);
                fs.renameSync(file.path, pathCompleto);

                // Agrego el path al objeto a actualizar
                datosActualizar.path = pathPublico;
            } else {
                console.log("No se subió un archivo nuevo.");
            }

            await ProductoORM.update(
                datosActualizar, // Actualizo solo los campos definidos ???
                {
                    where: {
                        id: obj_producto.id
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

            const producto_delete = await Producto.obtenerUno(obj_producto.id);

            if (producto_delete){
                await ProductoORM.update(
                    {activo: 0, stock: 0},
                     {
                        where:{id: obj_producto.id }
                     }
                );

                console.log("Producto marcado como inactivo en la base de datos, ID:", obj_producto.id);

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

    static async activar(obj_producto) {

        let rta = true;

        const obj = await Producto.obtenerUno(obj_producto.id);

        try {
            if (obj) {
                await ProductoORM.update(
                    {activo: 1, stock: 1}, // Al activar, también pongo el stock seteado en 1
                    {
                        where:{id: obj_producto.id }
                    }
                );
                console.log("Producto reactivado en la base de datos, ID:", obj_producto.id);
            }

        }
        catch(err){
            console.log(err.message);
            rta = false;
        }

        return rta;
    }
}


module.exports = Producto;