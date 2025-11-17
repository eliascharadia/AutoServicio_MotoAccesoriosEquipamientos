
document.addEventListener('DOMContentLoaded', function() {
    
    mostrarCarrito();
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

/**
 * La función `mostrarCarrito` muestra en la página web los productos que hay en el carrito junto con sus detalles,
 * y permite interactuar con ellos, como aumentar o disminuir la cantidad o eliminar artículos.
 */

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

/**
 * La función `asignarEventos` asigna eventos de clic a los botones que permiten eliminar,
 * aumentar o disminuir los productos en un carrito de compras.
 */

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


/**
 * La función `finalizarCompra` envía una solicitud POST a un endpoint específico de la API con el nombre del usuario
 * y el monto total de la compra, y luego muestra la respuesta en la consola.
 * @param nombreUsuario - nombre del usuario que hizo la compra
 * @returns La función `finalizarCompra` devuelve el `id` de la venta creada.
 */

async function finalizarCompra(id) {
    const total = calcularTotal();

    const body = {
        clienteId: id,
        total: total
    };

    const opciones = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    };

    try {
        const res = await manejadorFetch(URL_API + 'ventas', opciones);
        const data = await res.json();

        if (res.ok) {
            console.log("✅ Venta creada:", data);
        } else {
            console.error("❌ Error al crear venta:", data);
        }
        return data.data.id;
        
    } catch (error) {
        console.log(error.message);
    }
}



/**
 * La función `registrarVentaConProductos` envía de forma asíncrona una solicitud POST para registrar una venta con sus productos
 * y gestiona la respuesta según el resultado.
 * @param idVenta - El parámetro `idVenta` representa el ID de la venta o transacción en la que se quiere registrar un producto.
 * Esta función `registrarVentaConProductos` está diseñada para registrar una venta con un producto específico y su cantidad correspondiente.
 * @param idProducto - El parámetro `idProducto` representa el identificador único del producto que se está vendiendo en la transacción.
 * Este identificador se usa para asociar el producto con el registro de la venta en el sistema.
 * @param cantidad - `cantidad` es la cantidad de unidades del producto que se venden en la transacción.
 * Indica cuántas unidades de un producto específico se incluyen en la venta.
 */

async function registrarVentaConProductos(idVenta, idProducto, cantidad) {

    const body = {
        ventaId: idVenta,
        productoId: idProducto,
        cantidad: cantidad
    };

    const opciones = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    };

    try {

        const res = await manejadorFetch(URL_API + `ventas/ventaConProductos/${idVenta}`, opciones);
        const data = await res.json();

        if (res.ok) {
            console.log("✅ Venta con productos creada:", data);
        } else {
            console.error("❌ Error al crear venta:", data);
        }
    }catch(error){
        console.log(error.message);
    }
}


function mostrarTotal(){
    // Esta funcion muestra el footer de la tabla 
    // del carrito donde estan los botones de acciones y ademas
    // se le agregan el maanejador de evento.
    const total = calcularTotal();

    

    document.querySelector(".precio-total").innerHTML = `
            <button type="button" class="btn btn-dark" id="finalizarCompra">Finalizar compra</button>
            <button type="button" class="btn btn-light" id="vaciarCarrito">Vaciar Carrito</button>
            <h5> Total: $ ${total.toFixed(3)} </h5>       
    `;

    document.querySelector("#finalizarCompra").addEventListener('click', (e)=>{
        e.preventDefault();
        mostrarConfirmarCompra();
    });

    document.querySelector("#vaciarCarrito").addEventListener('click', (e)=>{
        e.preventDefault();
        vaciarCarrito();
        irInicio();
    });

}

async function comenzarProcesoDeVenta(){
    // Se invoca a la funcion finalizar compra para mandar un post a la 
    // base de datos y por ultimo se redirige a la pagina donde se muestra el
    // ticket al cliente
    const clienteRegistrado = await obtenerCliente();
    const idVenta = await finalizarCompra(clienteRegistrado.id );
    
    const carrito = obtenerCarrito();
    
    carrito.forEach(async producto => {
        // actualizar stock
        await registrarVentaConProductos(idVenta, producto.id, producto.cantidad);
        const productos = await obtenerProductos();
        const producto_bd = productos.find(p => p.id === producto.id);
        alert(JSON.stringify(producto_bd))
        if (!producto_bd) {
            console.error("❌ Producto no encontrado en la BD");
            return;
        }
        const stockNuevo = producto_bd.stock - producto.cantidad;

        if (stockNuevo < 0) {
            console.error("❌ Stock insuficiente");
            return;
        }
        await actualizarStock(producto.id, stockNuevo);

        console.log(`📦 Stock actualizado de ${producto.nombre}: ${stockNuevo}`);

    });

    vaciarCarrito();
    window.location.href = 'http://localhost:3000/ventas';
}

async function actualizarStock(idProducto, nuevoStock) {
    const opciones = {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stock: nuevoStock })
    };

    const res = await manejadorFetch(URL_API + `productos/${idProducto}`, opciones);
    const data = await res.json();

    if (!res.ok) {
        console.error("❌ Error actualizando stock:", data);
    } else {
        console.log("✅ Stock actualizado:", data);
    }
}

async function obtenerProductos(){
     try {
        const res = await manejadorFetch(URL_API + "productos/todos");

        const productos = await res.json();
        return productos; 
    } catch (error) {
        console.error("❌ Error en obtenerTodos():", error.message);
        return [];
    }
}




function mostrarConfirmarCompra() {
  // Obtener el modal y mostrarlo
  const modal = new bootstrap.Modal(document.getElementById('modalConfrimarCompra'));
  modal.show();
}


async function obtenerCliente() {
    const nombreCliente = JSON.parse(localStorage.getItem('cliente'));
    const obj = {
        nombreCliente: nombreCliente.nombre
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

        return data.data
    }catch(error){
        console.log(error.message);
    }
}





