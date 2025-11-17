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

function cambiarTema(){
    const btnTema = document.getElementById("btnTema");
    const icono = document.getElementById("iconoTema");
    const body = document.body;

    // Cargar tema guardado
    const temaGuardado = localStorage.getItem("tema") || "dark";
    body.setAttribute("data-theme", temaGuardado);

    icono.className = temaGuardado === "light" ? "bi bi-sun" : "bi bi-moon";

    // Alternar tema
    btnTema.addEventListener("click", () => {
        const temaActual = body.getAttribute("data-theme");
        const nuevoTema = temaActual === "dark" ? "light" : "dark";

        body.setAttribute("data-theme", nuevoTema);
        localStorage.setItem("tema", nuevoTema);

        icono.className = nuevoTema === "light" ? "bi bi-sun" : "bi bi-moon";
    });
}