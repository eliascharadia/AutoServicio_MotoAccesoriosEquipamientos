
document.addEventListener('DOMContentLoaded', async function() {
    
   await mostrarTicket();
    

    
});

/**
 * Esta función asíncrona hace una solicitud GET para obtener los datos de la última venta desde un endpoint de la API
 * y muestra el resultado en la consola.
 * @returns La función `obtenerUltimaVenta` devuelve los datos de la última venta si la solicitud se realiza correctamente.
 * Si ocurre un error durante la solicitud, se mostrará el mensaje de error en la consola.
 */
async function obtenerUltimaVenta(){

  const opciones = {
    method: "GET",
    headers: { 'Content-Type': 'application/json' }
  }

  try {
    const res = await manejadorFetch(URL_API + 'ventas/ultimaVenta', opciones);
    const data = await res.json();

    if (res.ok) {
        console.log("✅ Venta creada:", data);
        return data.data;
    } else {
        console.error("❌ Error al crear venta:", data);
    }
    
  } catch (error) {
    console.log(error);
  }
}

/**
 * La función `mostrarTicket` obtiene de forma asíncrona los datos de la última venta desde una API,
 * crea un modal con la información de esa venta
 * y registra en la consola si la operación fue exitosa o si hubo un error.
 */

async function mostrarTicket() {

  const dataVenta = await obtenerUltimaVenta();
  const dataCliente = await obtenerClientePorID(dataVenta.clienteId)
  
  const opciones = {
    method: "GET",
    headers: { 'Content-Type': 'application/json' }
  }

  try {
    const res = await manejadorFetch(URL_API + `ventas/ventaConProductos/${dataVenta.id}`, opciones);
    const data = await res.json();
    const ventaConProductos = data.data;
    if (data.exito) {
      console.log("✅ Venta con productos relacionados obtenida exitosamente:", data);
      armarModal(ventaConProductos, dataCliente.nombreUsuario);
    } else {
      console.error("❌ Error al obtener prodcutos con ventas:", data);
    }

    
  } catch (error) {
    console.log(error);
  }    
}

async function obtenerClientePorID(id) {
    const obj = {
        idCliente: id
    }

    const opciones = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(obj)
    };

    try {

        const res = await manejadorFetch(URL_API + `bienvenida/clientePorID`, opciones);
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


/**
 * La función `armarModal` llena un modal con los detalles de una venta, incluyendo los productos,
 * el precio total, el nombre del cliente, el número de pedido y la fecha.
 * @param venta - El parámetro `venta` en la función `armarModal` representa un objeto
 * que contiene la información de una transacción de venta.
 */
async function armarModal(venta, nombreCliente) {
  console.log(venta.fecha);
  const contenedor = document.getElementById("detalle-productos");
    contenedor.innerHTML = venta.Productos.map(p => `
      <div class="d-flex justify-content-between border-bottom mb-2">
        <span>${p.nombre} x${p.ProductoVenta.cantidad}</span>
        <span>$${(p.precio * p.ProductoVenta.cantidad).toFixed(2)}</span>
      </div>
    `).join("");

    document.getElementById("total-ticket").textContent = `$${venta.total}`;
    document.getElementById("nombreCliente-ticket").textContent = nombreCliente;
    document.getElementById("numeroOrden-ticket").textContent = `000${venta.id}`;
    document.getElementById("fecha-ticket").textContent = new Date(venta.fecha).toLocaleDateString("es-AR");

    const modal = new bootstrap.Modal(document.getElementById("modalTicket"));
    modal.show();
}

async function hacerPDF(){
  const idVenta = await obtenerUltimaVenta();
  window.open(`http://localhost:3000/ventas/ticket/${idVenta.id}`, "_blank");
}