
document.addEventListener('DOMContentLoaded', function() {
    const bienvenidaForm = document.getElementById('bienvenida-form');
    
    document.getElementById('ingresarAdmin').addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'http://localhost:3000/bienvenida/productos';
    });
   
    bienvenidaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        window.location.href = 'http://localhost:3000/bienvenida/productos';
    });
    

});