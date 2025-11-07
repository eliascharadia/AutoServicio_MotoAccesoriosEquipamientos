
document.addEventListener('DOMContentLoaded', function() {
    
    mostrarCarrito();
    
    
    let banderaTicket = document.getElementsByClassName("banderaTicket")[0];
    let valorTexto = banderaTicket.textContent.trim(); // "true" o "false"
    let valorBooleano = (valorTexto === "true");
    if (valorBooleano){
        mostrarTciketModal();
    }
    
});


function mostrarCarrito() {
    const productosEnCarrito = obtenerCarrito();
    let tbody = document.querySelector("#tabla-carrito tbody");
    tbody.innerHTML = ""; 
    
    productosEnCarrito.forEach(p =>{
        
        let  fila = document.createElement("tr");
        fila.innerHTML = `<td>
                            <img src=${p.path} alt=${p.nombre}>
                            ${p.nombre}
                          </td>
                          <td> 
                                <div class="input-group" style="width: 150px;">
                                <button class="btn btn-outline-secondary" id="decrementar" data-id="${p.id}" type="button">−</button>
                                <input type="text" class="form-control text-center" id="counter" value="${p.cantidad}" readonly>
                                <button class="btn btn-outline-secondary" id="aumentar" data-id="${p.id}"  type="button">+</button>
                                </div>
                          </td>
                          <td> $ ${calcularTotalIndividual(p.id)} </td>
                          <td>
                            <button class="btnEliminar">
                                <i class="bi bi-trash3" data-id="${p.id}"></i>
                            </button>
                          </td>`;
        tbody.appendChild(fila);
    });
    asignarEventos();
    mostrarTotal();
}


function manipularCantidad(idProducto, accion){
    /** 
    * Esta funcion sirve para aumentar o decrementar la cantidad de un producto en el carrito.
    * @param {int} idProducto - Id del prducto el cual se va a manipular su cantidad.
    */
    
    let carrito = obtenerCarrito();
    if (accion === "aumentar"){
        carrito = carrito.map(p=>{
            if (p.id === parseInt(idProducto)){
                return p = {...p, cantidad: p.cantidad + 1};
            }
            return p;
        });
    }else{
        carrito = carrito.map(p=>{
            if (p.id === parseInt(idProducto) && p.cantidad > 1){
                return p = {...p, cantidad: p.cantidad - 1};
            }
            return p;
        });
    }
    
    guardarCarrito(carrito);

}

function asignarEventos(){
    
    document.querySelectorAll(".btnEliminar").forEach( b =>{
        b.addEventListener('click', (e) => {
            e.preventDefault();
            
            const idProducto = e.target.getAttribute('data-id');
            eliminarDelCarrito(idProducto);
            mostrarCarrito();
            
        });
    });

    document.querySelectorAll("#aumentar").forEach( b =>{
        b.addEventListener('click', (e) => {
            e.preventDefault();

            const idProducto = e.target.getAttribute('data-id');
            manipularCantidad(idProducto, "aumentar");
            mostrarCarrito();
            
        });
    });

    document.querySelectorAll("#decrementar").forEach( b =>{
        b.addEventListener('click', (e) => {
            e.preventDefault();
            
            const idProducto = e.target.getAttribute('data-id');
            manipularCantidad(idProducto, "decre");
            mostrarCarrito();
            
        });
    });


}

function obtenerCarrito() {
    const carrito = localStorage.getItem('carrito');
    return carrito ? JSON.parse(carrito) : [];
}


// Eliminar un producto
function eliminarDelCarrito(idProducto) {
    let carrito = obtenerCarrito();
    carrito = carrito.filter(p => p.id !== parseInt(idProducto));
    guardarCarrito(carrito);
}


// Vaciar carrito
function vaciarCarrito() {
    localStorage.removeItem('carrito');
    localStorage.removeItem('cliente');
}


// Calcular total
function calcularTotal() {
    const carrito = obtenerCarrito();
    return carrito.reduce((total, p) => total + p.precio * p.cantidad, 0);
}

// Calcular total por cantidad de producto
function calcularTotalIndividual(idProducto) {
    const carrito = obtenerCarrito();
    const prod = carrito.filter(p => p.id === idProducto)[0];
    return prod.cantidad * prod.precio; 
}

function guardarCarrito(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito)); 
}


async function finalizarCompra(nombreUsuario) {
    const total = calcularTotal();

    const body = {
        nombreUsuario: nombreUsuario,
        total: total
    };

    const opciones = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    };

    const res = await manejadorFetch(URL_API + 'ventas', opciones);
    const data = await res.json();

    if (res.ok) {
        console.log("✅ Venta creada:", data);
    } else {
        console.error("❌ Error al crear venta:", data);
    }
}


function mostrarTotal(){
    const total = calcularTotal();

    

    document.querySelector(".precio-total").innerHTML = `
            <button type="button" class="btn btn-dark" id="finalizarCompra">Finalizar compra</button>
            <button type="button" class="btn btn-light" id="vaciarCarrito">Vaciar Carrito</button>
            <h5> Total: $ ${total.toFixed(3)} </h5>       
    `;

    document.querySelector("#finalizarCompra").addEventListener('click', (e)=>{
        e.preventDefault();
        const nombreUsuario = JSON.parse(localStorage.getItem('cliente'));
        finalizarCompra(nombreUsuario.nombre);
        vaciarCarrito();
        window.location.href = 'http://localhost:3000/ventas';
    });

    document.querySelector("#vaciarCarrito").addEventListener('click', (e)=>{
        e.preventDefault();
        vaciarCarrito();
        mostrarCarrito();
        irInicio();
    });

}


// Mostrar modal al agregar producto
function mostrarTciketModal() {
  // Obtener el modal y mostrarlo
  const modal = new bootstrap.Modal(document.getElementById('modalTicket'));
  modal.show();
}


function hacerPDF(){
    alert("Haciendo PDF");
}

function irInicio(){
    window.location.href = 'http://localhost:3000/bienvenida';
}

