const VentaORM = require('./venta_orm');

class Venta {

    // Obtener todas las ventas
    static async obtenerTodos() { 
        return await VentaORM.findAll();
    }

    // Agregar una nueva venta
    static async agregar(obj_venta) {
        let rta = true;

        try {
            await VentaORM.create({
                nombreUsuario: obj_venta.nombreUsuario,
                fecha: obj_venta.fecha || new Date(),
                total: obj_venta.total
            });
        }
        catch (err) {
            console.log("Error al agregar venta:", err.message);
            rta = false;
        }

        return rta;
    }

    // Modificar una venta existente (por ejemplo, actualizar total)
    static async modificar(obj_venta) {
        let rta = true;

        try {
            await VentaORM.update(
                {
                    total: obj_venta.total
                },
                {
                    where: {
                        id: obj_venta.id
                    }
                }
            );
        }
        catch (err) {
            console.log("Error al modificar venta:", err.message);
            rta = false;
        }

        return rta;
    }

    // Eliminar una venta
    static async eliminar(obj_venta) {
        let rta = true;

        try {
            const venta_delete = await Venta.obtenerUno(obj_venta.id);

            if (venta_delete) {
                await VentaORM.destroy({
                    where: {
                        id: obj_venta.id
                    }
                });
            }
        }
        catch (err) {
            console.log("Error al eliminar venta:", err.message);
            rta = false;
        }

        return rta;
    }

    // Obtener una venta por ID
    static async obtenerUno(id) { 
        return await VentaORM.findByPk(id);
    }
}

module.exports = Venta;
