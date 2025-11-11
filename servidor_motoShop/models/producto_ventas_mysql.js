const ProductoVentaORM = require('./producto_venta_orm');

class ProductoVenta {

    // Obtener todas las relaciones productos-ventas
    static async obtenerTodos() { 
        return await ProductoVentaORM.findAll();
    }

    // Agregar una nueva relación producto-venta
    static async agregar(obj_relacion) {
        let rta = true;

        try {
            await ProductoVentaORM.create({
                ventaId: obj_relacion.ventaId,
                productoId: obj_relacion.productoId,
                cantidad: obj_relacion.cantidad
            });
        }
        catch (err) {
            console.log("Error al agregar producto_venta:", err.message);
            rta = false;
        }

        return rta;
    }

    // Modificar cantidad (por ejemplo)
    static async modificar(obj_relacion) {
        let rta = true;

        try {
            await ProductoVentaORM.update(
                {
                    cantidad: obj_relacion.cantidad
                },
                {
                    where: {
                        id: obj_relacion.id
                    }
                }
            );
        }
        catch (err) {
            console.log("Error al modificar producto_venta:", err.message);
            rta = false;
        }

        return rta;
    }

    // Eliminar una relación producto-venta
    static async eliminar(obj_relacion) {
        let rta = true;

        try {
            const relacion_delete = await ProductoVenta.obtenerUno(obj_relacion.id);

            if (relacion_delete) {
                await ProductoVentaORM.destroy({
                    where: {
                        id: obj_relacion.id
                    }
                });
            }
        }
        catch (err) {
            console.log("Error al eliminar producto_venta:", err.message);
            rta = false;
        }

        return rta;
    }

    // Obtener una relación por ID
    static async obtenerUno(id) { 
        return await ProductoVentaORM.findByPk(id);
    }
}

module.exports = ProductoVenta;
