
document.addEventListener('DOMContentLoaded', function() {
    const bienvenidaForm = document.getElementById('bienvenida-form');
   
    bienvenidaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        window.location.href = 'http://localhost:3000/bienvenida/productos';
    });
    

});