document.addEventListener('DOMContentLoaded', function() {
    const autocompletarBtn = document.getElementById('autocompletarUsuario');
    
    // botón de autocompletar maneja el autocompletado
    if (autocompletarBtn) {
        autocompletarBtn.addEventListener('click', function(event) {
            event.preventDefault();
            
            // Autocompletar los campos
            document.getElementById('correoUsuario').value = 'lean@gmail.com';
            document.getElementById('claveUsuario').value = '123';
            
        });
    }
    
});