
document.addEventListener('DOMContentLoaded', function() {
    const bienvenidaForm = document.getElementById('bienvenida-form');
    
    document.getElementById('ingresarAdmin').addEventListener('click', function(e) {
        e.preventDefault();
         window.location.href = 'http://localhost:3000/admin/login';
    });
    
    bienvenidaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        guardarNombreCliente();
        window.location.href = 'http://localhost:3000/productos';
    });
    

});



function guardarNombreCliente() {
    const nombreCliente = document.querySelector("#nombreCliente").value;
    const obj = {
        nombre: nombreCliente
    }
    localStorage.setItem('cliente', JSON.stringify(obj)); 
}