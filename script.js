document.addEventListener('DOMContentLoaded', function() {
    // 1. Obtener la referencia al botón usando su ID
    const botonColor = document.getElementById('botonColor');
    
    // 2. Obtener la referencia al cuerpo del documento (el elemento a cambiar)
    const body = document.body;

    // 3. Función para generar un color hexadecimal aleatorio (e.g., #A34F9C)
    function generarColorAleatorio() {
        // '0123456789ABCDEF' son los posibles caracteres hexadecimales
        let color = '#';
        const caracteres = '0123456789ABCDEF';
        
        // Generar 6 caracteres aleatorios para formar el color
        for (let i = 0; i < 6; i++) {
            color += caracteres[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // 4. Asignar el evento al botón
    // Cuando se haga clic en el botón, se ejecuta la función
    botonColor.addEventListener('click', function() {
        // 5. Aplicar el color generado al fondo del body
        body.style.backgroundColor = generarColorAleatorio();
    });
});