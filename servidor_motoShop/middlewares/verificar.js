
 const verificarSession = (request, response, next)=>{

    if( ! request.session.usuario ){
        return response.redirect("/admin/login");
    }

    //console.log("Usuario en sesión:", response.locals.usuario);
    response.locals.usuario = request.session.usuario;

    next();
};

module.exports = { verificarSession };
