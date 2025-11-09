document.addEventListener('DOMContentLoaded', function() {
    const registroForm = document.getElementById('registro-form');
    
    document.getElementById('ingresarUsuario').addEventListener('click', function(e) {
        e.preventDefault();

         let correoUsuario = document.querySelector("#correoUsuario").value;
         let passwordUsuario = document.querySelector("#claveUsuario").value;

          
    });
    
    registroForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        window.location.href = 'http://localhost:3000/dashboard';
    });
    

});

