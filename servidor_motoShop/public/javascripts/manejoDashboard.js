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

/*
document.getElementsByName("btnEliminar").forEach((boton)=>{

        boton.addEventListener("click", ()=>{ 

            let codigo = boton.getAttribute("data-codigo");

            if(confirm(`¿Seguro de eliminar producto con código ${codigo}?`)){
                
                eliminarProductoFoto(codigo);
            }                
        });
    });
    
    
document.getElementsByName("btnModificar").forEach((boton)=> {

        boton.addEventListener("click", ()=> { 

            let obj= boton.getAttribute("data-obj");
            let obj_dato = JSON.parse(obj);

            document.getElementById("codigo").value = obj_dato.codigo;
            document.getElementById("marca").value = obj_dato.marca;
            document.getElementById("precio").value = obj_dato.precio;   
            document.getElementById("img_foto").src = URL_API + obj_dato.path;
            document.getElementById("div_foto").style.display = "block";

            document.getElementById("codigo").readOnly = true;

            let btn = document.getElementById("btnForm");
            btn.value = "Modificar";

            btn.onclick = ()=> modificarProductoFoto();
        });
    }); */