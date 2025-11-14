
 const verificarSession = (request, response, next)=>{

    if( ! request.session.usuario ){
        return response.redirect("/admin/login");
    }

    //console.log("Usuario en sesión:", response.locals.usuario);
    response.locals.usuario = request.session.usuario;

    next();
};


const verificarCliente = (req, res, next) => {
    if (!req.session.cliente) {
        return res.redirect("/bienvenida");
    }

    // Enviar datos del cliente a las vistas
    res.locals.cliente = req.session.cliente;

    next();
};

module.exports = { verificarSession, verificarCliente };
