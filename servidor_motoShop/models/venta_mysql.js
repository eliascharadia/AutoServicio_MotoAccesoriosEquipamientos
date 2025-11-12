const { VentaModel, ProductoModel, ClienteModel } = require("./relaciones");


class Venta {

    // Obtener todas las ventas
    static async obtenerTodos() { 
        return await VentaModel.findAll();
    }

    // Agregar una nueva venta
    static async agregar(obj_venta) {
        let rta = true;
        try {
            return await VentaModel.create({
                clienteId: obj_venta.clienteId,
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
            await VentaModel.update(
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
                await VentaModel.destroy({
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
        return await VentaModel.findByPk(id);
    }

    static async obtenerVentasConProductos(id){
        let rta = true;
        try {
          return await VentaModel.findByPk(id, {
          include: {
            model: ProductoModel,
            as: "Productos",
            through: { attributes: ["cantidad"] } // Trae también la cantidad desde la tabla intermedia
          }
        });
        
            
        } catch (error) {

            console.log("Error al eliminar venta: " + error.message);
            rta = false;
        }

        return rta;
    }

    static async obtenerVentasConProductosClientes(id){
        let rta = true;
        try {
          return await VentaModel.findByPk(id, {
          include: [
                { model: ClienteModel, as: "cliente" },
                { model: ProductoModel, as: "Productos", through: { attributes: ["cantidad"] } }
            ]
            });
        
            
        } catch (error) {

            console.log("Error al encontrar venta: " + error.message);
            rta = false;
        }

        return rta;
    }    
}

module.exports = Venta;
