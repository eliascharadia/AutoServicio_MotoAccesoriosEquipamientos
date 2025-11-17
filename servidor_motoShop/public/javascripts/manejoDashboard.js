document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('btnAgregarProducto').addEventListener('click', function(e) {
        e.preventDefault();
         window.location.href = 'http://localhost:3000/admin/dashboard/nuevo';
    });

    document.getElementsByName("btnEliminar").forEach((boton)=>{

        boton.addEventListener("click", async()=>{ 

            let codigo = boton.getAttribute("data-codigo");
    
            const result = await Swal.fire({
                title: '¿Estás seguro?',
                text: `¿Seguro de eliminar producto con id ${codigo}?`,
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#d33',
                cancelButtonColor: '#3085d6',
                confirmButtonText: 'Sí, eliminar',
                cancelButtonText: 'Cancelar',
                background: '#fff',
                backdrop: 'rgba(0,0,0,0.4)'
            });

            if (result.isConfirmed) {
                eliminarProducto(codigo);
            }           
        });
    });

    const botonesActivar = document.getElementsByName("btnActivar");
    botonesActivar.forEach((boton)=>{

        boton.addEventListener("click", async()=>{ 
            let codigo = boton.getAttribute("data-codigo");

            const result = await Swal.fire({
                title: '¿Reactivar producto?',
                text: `¿Está seguro de que desea reactivar el producto ID ${codigo}?`,
                icon: 'question',
                showCancelButton: true,
                confirmButtonColor: '#198754',
                cancelButtonColor: '#6c757d',
                confirmButtonText: 'Sí, reactivar',
                cancelButtonText: 'Cancelar',
                background: '#fff'
            });
            if (result.isConfirmed) {
                activarProducto(codigo);
            }
        });
    });
});

async function eliminarProducto(id) {

    let data = `{"id": ${id}}`;

    const opciones = {
        method: "DELETE",
        body: data,
        headers: {"Accept": "*/*", "Content-Type": "application/json"},
    };

    try {
        Swal.fire({
            title: 'Eliminando producto...',
            text: 'Por favor espere',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        let res = await manejadorFetch(URL_API + "admin/dashboard" + "/" + id, opciones);
    
        let resCadena = await res.json(); 

        Swal.close(); // Cierro el Swal de carga

        if(resCadena.exito) {
            await Swal.fire({
                title: '¡Eliminado!',
                text: 'El producto ha sido eliminado correctamente.',
                icon: 'success',
                confirmButtonText: 'Aceptar',
                timer: 2000,
                timerProgressBar: true
            });
            // Recarga la pagina para ver los cambios
            window.location.reload();
        } else {
            await Swal.fire({
                title: 'Error',
                text: resultado.mensaje,
                icon: 'error',
                confirmButtonText: 'Aceptar'
            });
        }

    } catch (err) {
    
        fail(err);
    }
}

async function activarProducto(id) {
    // const id = this.getAttribute("data-codigo");
    
    
    const opciones = {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        }
    };

    try {
        Swal.fire({
            title: 'Activando producto...',
            text: 'Por favor espere',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        
        let res = await fetch(`/admin/dashboard/activar/${id}`, opciones);
        let data = await res.json();

        Swal.close(); // Cierro el Swal de carga

        if (data.exito) {
            await Swal.fire({
                title: '¡Activado!',
                text: data.mensaje,
                icon: 'success',
                confirmButtonText: 'Aceptar',
                timer: 2000,
                timerProgressBar: true
            });

            window.location.reload(); // Recargar la página para ver el cambio
        } else {
            await Swal.fire({
                title: 'Error',
                text: data.mensaje,
                icon: 'error',
                confirmButtonText: 'Aceptar'
            });
            // throw new Error(data.mensaje);
        }
    } catch (err) {
        Swal.close();
        console.error("Error al activar:", err.message);
    }
    
}