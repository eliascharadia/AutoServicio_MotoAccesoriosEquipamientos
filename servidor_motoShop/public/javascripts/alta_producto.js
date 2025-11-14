window.addEventListener("load", () => {

    document.getElementById("btnForm").addEventListener("submit", function(e) {
        e.preventDefault();
        agregarProductoFoto();
    });


});

async function agregarProductoFoto() {
        
    let nombre = document.getElementById("nombre").value;
    let descripcion = document.getElementById("descripcion").value;
    let precio = parseFloat(document.getElementById("precio").value);
    let tipo = document.getElementById("tipo").value;
    let stock = parseInt(document.getElementById("stock").value);
    let foto = document.getElementById("foto");

    let data = {
        "nombre" : nombre,
        "descripcion" : descripcion,
        "precio" : precio,
        "tipo": tipo,
        "stock": stock
    };    

    let form = new FormData();
    form.append('foto', foto.files[0]);
    form.append('obj_producto', JSON.stringify(data));

    const opciones = {
        method: "POST",
        body: form,
    };

    try {

        let res = await manejadorFetch(URL_API + "admin/dashboard", opciones);
    
        let resCadena = await res.text(); 
        
        console.log("Agregar: ", resCadena);
        
        window.location.href = URL_API + "admin/dashboard";

    } catch (err) {
    
        console.log("Error al agregar producto: " + err.message)
    }
}