const { ClienteModel, VentaModel } = require("./relaciones");

class Cliente {

    // Obtener todos los clientes
    static async obtenerTodos() {
        try {
            return await ClienteModel.findAll({
                include: { model: VentaModel, as: "ventas" } // opcional: para ver sus ventas
            });
        } catch (err) {
            console.log("Error al obtener clientes:", err.message);
            return [];
        }
    }

    // Agregar un nuevo cliente
    static async agregar(obj_cliente) {
        let rta = true;

        try {
            return await ClienteModel.create({
                nombreUsuario: obj_cliente.nombreUsuario
            });
        } catch (err) {
            console.log("Error al agregar cliente:", err.message);
            rta = false;
        }

        return rta;
    }

    // Modificar un cliente existente
    static async modificar(obj_cliente) {
        let rta = true;

        try {
            await ClienteModel.update(
                { nombreUsuario: obj_cliente.nombreUsuario },
                { where: { id: obj_cliente.id } }
            );
        } catch (err) {
            console.log("Error al modificar cliente:", err.message);
            rta = false;
        }

        return rta;
    }

    // Eliminar un cliente
    static async eliminar(obj_cliente) {
        let rta = true;

        try {
            const cliente_delete = await Cliente.obtenerUno(obj_cliente.id);

            if (cliente_delete) {
                await ClienteModel.destroy({
                    where: { id: obj_cliente.id }
                });
            }
        } catch (err) {
            console.log("Error al eliminar cliente:", err.message);
            rta = false;
        }

        return rta;
    }

    // Obtener un cliente por ID
    static async obtenerUno(id) {
        try {
            return await ClienteModel.findByPk(id, {
                include: { model: VentaModel, as: "ventas" } // opcional
            });
        } catch (err) {
            console.log("Error al obtener cliente:", err.message);
            return null;
        }
    }

    // Obtener un cliente por nombre de usuario
    static async obtenerPorNombre(nombreUsuario) {
        try {
            return await ClienteModel.findOne({
                where: { nombreUsuario },
                include: { model: VentaModel, as: "ventas" }
            });
        } catch (err) {
            console.log("Error al buscar cliente:", err.message);
        }
    }
}

module.exports = Cliente;