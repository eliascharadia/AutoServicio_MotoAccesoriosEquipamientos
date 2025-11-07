
const UsuarioORM = require('./usuario_orm');



class Producto {


    static async obtenerTodos() { 

        return await UsuarioORM.findAll();
    }

    static async agregar(obj_usuario) {

        let rta = true;

        try {
            await UsuarioORM.create(
                {
                    codigo: obj_usuario.id,
                    nombre: obj_usuario.nombre,
                    password: obj_usuario.password
                }
            );
        }
        catch(err){
            console.log(err.message);
            rta = false;
        }

        return rta;
    }
   
    static async modificar(obj_usuario, file) {

        let rta = true;

        try {

            await UsuarioORM.update(
                {
                    password: obj_usuario.password
                },
                {
                    where: 
                    {
                        id: obj_usuario.id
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

    static async eliminar(obj_usuario) {

        let rta = true;

        try {

            const producto_delete = await Producto.obtenerUno(obj_usuario.id);

            if (producto_delete){
                await UsuarioORM.destroy({
                    where:{
                        id: obj_usuario.id
                    }
                });
            }
        
        
        }
        catch(err){
            console.log(err.message);
            rta = false;
        }

        return rta;
    }

    static async obtenerUno(id) { 

       return await UsuarioORM.findByPk(id);
    }
}


module.exports = Producto;