window.addEventListener("load", () => {
    console.log("modificar_producto.js cargado correctamente");
    document.querySelector("#frm").addEventListener("submit", modificarProducto);
});

async function modificarProducto(e) {
    e.preventDefault();
    let id = document.getElementById("productoId").value; // id del producto desde el campo oculto

    let nombre = document.getElementById("nombre").value;
    let descripcion = document.getElementById("descripcion").value;
    let precio = parseFloat(document.getElementById("precio").value);
    let tipo = document.getElementById("tipo").value;
    let stock = parseInt(document.getElementById("stock").value);
    let foto = document.getElementById("foto");

    let obj_producto = {
        "id": parseInt(id),
        "nombre": nombre,
        "descripcion": descripcion,
        "precio": precio,
        "tipo": tipo,
        "stock": stock
    };
    let formData = new FormData();
    formData.append("obj_producto", JSON.stringify(obj_producto));

    // Solo agregar la foto si se selecciono una nueva
    if (foto.files[0]) {
        console.log("Nueva imagen seleccionada:", foto.files[0].name);
        formData.append("foto", foto.files[0]);
    } else {
        console.log("No hay nueva imagen seleccionada");
    }

    const opciones = {
        method: "PUT",
        body: formData
    };

    try {
        let res = await manejadorFetch("/admin/dashboard",  opciones);
        let resCadena = await res.text();
        console.log("Modificar: ", resCadena);

        window.location.href = "/admin/dashboard";
    } catch (err) {
        fail(err);
    }
}