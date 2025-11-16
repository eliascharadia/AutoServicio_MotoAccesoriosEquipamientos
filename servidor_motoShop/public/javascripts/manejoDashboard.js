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