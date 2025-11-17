
document.addEventListener('DOMContentLoaded', function() {
    localStorage.removeItem('carrito');
    localStorage.removeItem('cliente');
    const bienvenidaForm = document.getElementById('bienvenida-form');
    
    document.getElementById('ingresarAdmin').addEventListener('click', function(e) {
        e.preventDefault();
         window.location.href = 'http://localhost:3000/admin/login';
    });
    
    bienvenidaForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        guardarNombreCliente();
        let cliente = await obtenerCliente();

        if ( ! cliente.exito ){
            cliente = await registrarCliente();
        }
        crearSesionCliente(cliente.data.nombreUsuario);
    });
    
    cambiarTema();
});

/**
 * La función `crearSesionCliente` envía una solicitud POST a un endpoint específico de la API
 * para crear una sesión de cliente usando el nombre proporcionado, y maneja la respuesta según el resultado.
 * @param nombreCliente - El parámetro `nombreCliente` representa el nombre del cliente para el cual
 * se quiere iniciar una sesión. La función envía este nombre en el cuerpo de la petición al endpoint
 * `bienvenida/loginCliente` para comenzar la sesión.
 */

async function crearSesionCliente(nombreCliente) {
    const obj = {
        nombreUsuario: nombreCliente
    }

    const opciones = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(obj)
    };


     try {

        const res = await manejadorFetch(URL_API + `bienvenida/loginCliente`, opciones);
        const data = await res.json();

        if (data.ok) {
            window.location.href = data.redirect;
        } else {
            console.error("Error:", data.mensaje);
        }

    }catch(error){
        console.log(error.message);
    }
}

function guardarNombreCliente() {
    const nombreCliente = document.querySelector("#nombreCliente").value;
    const obj = {
        nombre: nombreCliente
    }
    localStorage.setItem('cliente', JSON.stringify(obj)); 
}

/**
 * La función `registrarCliente` envía una solicitud POST a un endpoint específico de la API
 * para registrar a un cliente y maneja la respuesta según el resultado.
 * @returns La función devuelve el objeto `data` si el registro del cliente se realiza correctamente.
 * Si ocurre un error durante el proceso, se mostrará el mensaje de error en la consola.
 */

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

        if (data.exito) {
            console.log("✅ Registro de cliente exitoso:", data);
            return data;
        } else {
            console.error("❌ Error al crear el registro del cliente:", data);
        }
    }catch(error){
        console.log(error.message);
    }
}


/**
 * La función `obtenerCliente` envía una solicitud POST a un endpoint de la API
 * para verificar la información de un cliente y registra si la operación fue exitosa o falló.
 * @returns La función devuelve el objeto `data` obtenido de la respuesta de la API luego de verificar al cliente.
 * Si la verificación es exitosa, mostrará un mensaje de éxito junto con los datos.
 * Si ocurre un error, mostrará un mensaje de error con la información recibida.
 */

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
            console.log("✅ Se obtuvo al cliente exitosamente.:", data);
        } else {
            console.error("❌ Error al obtener cliente.:", data);
        }
        return data;
    }catch(error){
        console.log(error.message);
    }
}
