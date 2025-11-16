document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('btnAgregarProducto').addEventListener('click', function(e) {
        e.preventDefault();
         window.location.href = 'http://localhost:3000/admin/dashboard/nuevo';
    });

    document.getElementsByName("btnEliminar").forEach((boton)=>{

        boton.addEventListener("click", ()=>{ 

            let codigo = boton.getAttribute("data-codigo");

            if(confirm(`¿Seguro de eliminar producto con id ${codigo}?`)){
                
                eliminarProducto(codigo);
            }                
        });
    });

    const botonesActivar = document.getElementsByName("btnActivar");
    botonesActivar.forEach((boton)=>{

        boton.addEventListener("click", ()=>{ 
            let codigo = boton.getAttribute("data-codigo");
            activarProducto(codigo);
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

        let res = await manejadorFetch(URL_API + "admin/dashboard" + "/" + id, opciones);
    
        let resCadena = await res.text(); 
        
        console.log("Eliminar: ", resCadena);

        // Recarga la pagina para ver los cambios
        window.location.reload();

    } catch (err) {
    
        fail(err);
    }
}

async function activarProducto(id) {
    // const id = this.getAttribute("data-codigo");
    
    if (confirm(`¿Está seguro de que desea reactivar el producto ID ${id}?`)) {
        
        const opciones = {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            }
        };

        try {
            let res = await fetch(`/admin/dashboard/activar/${id}`, opciones);
            let data = await res.json();

            if (data.exito) {
                //alert(data.mensaje);
                window.location.reload(); // Recargar la página para ver el cambio
            } else {
                throw new Error(data.mensaje);
            }
        } catch (err) {
            console.error("Error al activar:", err.message);
            alert("Error al activar el producto.");
        }
    }
}