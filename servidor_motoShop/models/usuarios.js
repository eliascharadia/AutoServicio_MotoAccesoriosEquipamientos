const db = require('./db');

class Usuario {

    // Obtener todos los usuarios
    static async obtenerTodos() {
        let resultado = [];
        try {
            [resultado] = await db.query("SELECT * FROM `usuarios`");
        } catch (error) {
            console.error("Error al obtener usuarios:", error);
        }
        return resultado;
    }

    // Obtener un usuario por su ID
    static async obtenerPorId(id) {
        let resultado = [];
        try {
            [resultado] = await db.query("SELECT * FROM `usuarios` WHERE `id` = ?", [id]);
        } catch (error) {
            console.error("Error al obtener usuario:", error);
        }
        return resultado[0];
    }

    // Obtener un usuario por su email (para login)
    static async obtenerPorEmail(email) {
        let resultado = [];
        try {
            [resultado] = await db.query("SELECT * FROM `usuarios` WHERE `email` = ?", [email]);
        } catch (error) {
            console.error("Error al obtener usuario por email:", error);
        }
        return resultado[0];
    }

    // Agregar nuevo usuario
    static async agregar(usuario) {
        let exito = true;
        try {
            await db.query(
                "INSERT INTO `usuarios`(`nombre`, `email`, `password`, `rol`) VALUES (?, ?, ?, ?)",
                [usuario.nombre, usuario.email, usuario.password, usuario.rol || 'cliente']
            );
        } catch (error) {
            console.error("Error al agregar usuario:", error);
            exito = false;
        }
        return exito;
    }

    // Eliminar usuario (opcional)
    static async eliminar(id) {
        let exito = true;
        try {
            await db.query("DELETE FROM `usuarios` WHERE `id` = ?", [id]);
        } catch (error) {
            console.error("Error al eliminar usuario:", error);
            exito = false;
        }
        return exito;
    }
}

module.exports = Usuario;
