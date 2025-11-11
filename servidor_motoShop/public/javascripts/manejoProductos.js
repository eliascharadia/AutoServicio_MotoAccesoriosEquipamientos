

document.addEventListener('DOMContentLoaded', function() {
    
    document.getElementsByName("AgregarCarrito").forEach((boton) =>{
        boton.addEventListener("click", ()=> { 

            let obj= boton.getAttribute("data-obj");
            let obj_dato = JSON.parse(obj);
            agregarAlCarrito(obj_dato);
            actualizarContadorCarrito();
        });
    });
    actualizarContadorCarrito();
});

function actualizarContadorCarrito() {
  const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  const contador = document.getElementById('contadorCarrito');

  if (carrito.length > 0) {
    contador.style.display = 'inline';
    contador.textContent = carrito.length;
  } else {
    contador.style.display = 'none';
  }
}



function obtenerCarrito() {
    const carrito = localStorage.getItem('carrito');
    return carrito ? JSON.parse(carrito) : [];
}

function guardarCarrito(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito)); 
}


function agregarAlCarrito(producto) {
    let carrito = obtenerCarrito();
    const existe = carrito.find(p => p.id === producto.id);
    
    if (existe) {
        existe.cantidad += 1; // sumo de a una unidad
    } else {
        producto.cantidad = 1;
        carrito.push(producto);
    }

    guardarCarrito(carrito);
    mostrarModalCarrito(producto.nombre);
}




// Mostrar modal al agregar producto
function mostrarModalCarrito(nombreProducto) {
  
  const mensaje = document.getElementById("modalCarritoMensaje");
  mensaje.textContent = `🛒 ${nombreProducto} fue agregado al carrito.`;

  // Obtener el modal y mostrarlo
  const modal = new bootstrap.Modal(document.getElementById('modalCarrito'));
  modal.show();
}


function irAlCarrito() {
  window.location.href = URL_API + "productos/carrito";
}



