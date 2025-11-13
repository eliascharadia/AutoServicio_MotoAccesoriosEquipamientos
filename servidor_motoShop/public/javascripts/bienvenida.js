
document.addEventListener('DOMContentLoaded', function() {
    const bienvenidaForm = document.getElementById('bienvenida-form');
    
    document.getElementById('ingresarAdmin').addEventListener('click', function(e) {
        e.preventDefault();
         window.location.href = 'http://localhost:3000/admin/login';
    });
    
    bienvenidaForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        guardarNombreCliente();
        const cliente = await obtenerCliente();
        
        if ( ! cliente.exito ){
            registrarCliente();
        }
        window.location.href = 'http://localhost:3000/productos';
    });
    
    cambiarTema();
});



function guardarNombreCliente() {
    const nombreCliente = document.querySelector("#nombreCliente").value;
    const obj = {
        nombre: nombreCliente
    }
    localStorage.setItem('cliente', JSON.stringify(obj)); 
}

async function registrarCliente() {
    const nombreCliente = document.querySelector("#nombreCliente").value;
    const obj = {
        nombreUsuario: nombreCliente
    }

    const opciones = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(obj)
    };

    try {

        const res = await manejadorFetch(URL_API + `bienvenida`, opciones);
        const data = await res.json();

        if (res.exito) {
            console.log("✅ Venta con productos creada:", data);
        } else {
            console.error("❌ Error al crear venta:", data);
        }
    }catch(error){
        console.log(error.message);
    }
}


async function obtenerCliente() {
    const nombreCliente = document.querySelector("#nombreCliente").value;
    const obj = {
        nombreCliente: nombreCliente
    }

    const opciones = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(obj)
    };

    try {

        const res = await manejadorFetch(URL_API + `bienvenida/verificandoCliente`, opciones);
        const data = await res.json();

        if (data.exito) {
            console.log("✅ Venta con productos creada:", data);
            
        } else {
            console.error("❌ Error al crear venta:", data);
        }

        return data;
    }catch(error){
        console.log(error.message);
    }
}



function cambiarTema(){
    const botonTema = document.getElementById("alternarTema");

    // Ver si hay un tema guardado en localStorage
    const temaGuardado = localStorage.getItem("tema");
    if (temaGuardado === "oscuro") {
        document.body.classList.add("dark-mode");
    }

    // Alternar tema al hacer clic
    botonTema.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const esOscuro = document.body.classList.contains("dark-mode");
        localStorage.setItem("tema", esOscuro ? "oscuro" : "claro");
    });
}