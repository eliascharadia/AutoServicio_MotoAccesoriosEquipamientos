const URL_API = "http://localhost:3000/"; 

function irInicio(){
    vaciarCarrito();
    window.location.href = 'http://localhost:3000/bienvenida/logout';
}

// Vaciar carrito
function vaciarCarrito() {
    localStorage.removeItem('carrito');
    localStorage.removeItem('cliente');
}


const manejadorFetch = async (url, options) => {
    return await fetch(url, options)
        .then(manejadorError);
};

const manejadorError = (res) => {
    if ( ! res.ok)
    {
        throw new Error(res.statusText);
    } 

    return res;
};