const Usuario = require ("../models/usuario_orm");

const bcrypt = require("bcrypt");// para encriptar clave de usuario nuevo

//llamar a la vista de login
exports.mostrarLogin = async (request, response)=>{

    const titulo = "LOGIN";
    const scripts = [{src:"../javascripts/varios.js"}, {src:"../javascripts/manejoLogin.js"}];

    response.render("login", {scripts:scripts, titulo:titulo, error:null});
};

exports.mostrarRegistro = async (request, response)=>{

    const titulo = "REGISTRO";
    const scripts = [{src:"../javascripts/varios.js"}];
    const styles = "../stylesheets/registroEstilos.css";

    response.render("registro", {scripts:scripts, titulo:titulo, estilos:styles, error:null});
};

exports.registrar = async (request, response)=>{

    const scripts = [{src:"../javascripts/varios.js"}];

    try {
        
        const {email, password } = request.body;

        const existe = await Usuario.findOne( { where : { email } });

        if( existe ){
            return response.render("registro", {scripts:scripts, titulo:"REGISTRO", error:"El usuario está repetido."});
        }

        const  hash = await bcrypt.hash(password, 10);

        await Usuario.create( { email, password : hash } );

        return response.redirect("/admin/login");

    } catch (error) {
        console.log(error);
        response.status(500).render("registro", {scripts:scripts, titulo:"REGISTRO", error:"El servidor se rompió"})
    }
};

exports.login = async (request, response)=>{

    const scripts = [{src:"../javascripts/varios.js"}];

    try {
        
        const { email, password } = request.body;

        const usuario = await Usuario.findOne( { where : { email } });

        if( ! usuario || ! (await bcrypt.compare(password, usuario.password))  ){
            return response.render("login", {scripts:scripts, titulo:"LOGIN", error:"Las credenciales son inválidas."});
        }

        request.session.usuario = {  id: usuario.id,
                                    email: usuario.email,
                                    password: usuario.password
                                };

        return response.redirect("/admin/dashboard");

    } catch (error) {
        console.log(error);
        response.status(500).render("login", {scripts:scripts, titulo:"LOGIN", error:"El servidor se rompió"})
    }
};

exports.logout = async (request, response)=>{ request.session.destroy(
    () => response.redirect("/admin/login")
) };