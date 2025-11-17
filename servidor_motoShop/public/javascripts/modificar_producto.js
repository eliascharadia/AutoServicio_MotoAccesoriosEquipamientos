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

    const confirmacion = await Swal.fire({
        title: '¿Estás seguro de modificar el producto?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Sí, modificar producto',
        cancelButtonText: 'Cancelar',
        width: '600px'
    });

    if (!confirmacion.isConfirmed) {
        await Swal.fire({
            title: 'Modificación cancelada',
            text: 'Los cambios no se guardaron',
            icon: 'info',
            timer: 2000,
            showConfirmButton: false
        });
        return;
    }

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
        Swal.fire({
            title: 'Modificando producto...',
            text: 'Por favor espere',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        let res = await manejadorFetch("/admin/dashboard",  opciones);
        let resCadena = await res.json();

        Swal.close(); // Cierro el Swal de carga
        
        console.log("Modificar: ", resCadena);

        if (resCadena.exito) {
            await Swal.fire({
                title: '¡Modificado!',
                text: 'Producto modificado exitosamente',
                icon: 'success',
                confirmButtonText: 'Aceptar',
                timer: 2000,
                timerProgressBar: true
            });

            window.location.href = "/admin/dashboard";
        } else {
            await Swal.fire({
                title: 'Error',
                text: resultado.mensaje || 'Error al modificar el producto',
                icon: 'error',
                confirmButtonText: 'Aceptar'
            });
        }

        
    } catch (err) {
        fail(err);
    }
}