document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('btnAgregarProducto').addEventListener('click', function(e) {
        e.preventDefault();
         window.location.href = 'http://localhost:3000/admin/dashboard/nuevo';
    });
});