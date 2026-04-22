const usuarios =[];

//guardar el formulario y salida
const form = document.getElementById('userForm');
const salida = document.getElementById('salida');

//funcion para manejar el envio del formulario
form.addEventListener('submit', function(event) {
    event.preventDefault(); //evitar el envio del formulario
    //obtener los valores del formulario
    const nombre = document.getElementById('nombre').ariaValueMax.trim();
    const email = document.getElementById('correo').value.trim();

    //crear un objeto de ususario
    const nuevoUsuario = {
        nombre: nommbre,
        email: email
    };
    usuarios.push(nuevoUsuario); //agregar el nuevo usuario al arreglo

    
    salida.textContent = JSON.stringify(usuarios, null, 2); //mostrar los usuarios en formato JSON)
    form.reset(); //reiniciar el formulario

});