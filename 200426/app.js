//variables y referencias al DOM
const form = document.getElementById('userForm');
const salida = document.getElementById('salidaJSON');
const descargar8tn = document.getElementById('descargar8tn');

//inicializar el arreglo de usuarios desde localStorage o crear uno nuevo
let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
//mostrar los usuarios en la slaida
mostrarUsuarios();
//Evento para eniar datos desde el formulario
form.addEventListener('submit',
function(e) {
    e.preventDefault();
    //Obtener los valores de los campos del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('correo').value.trim();
    //crewar un objeto con los datos del usuario
    const nuevoUsuario = { 
        nombre: nombre,
        email: email
    };
    //agregar el array 
    usuarios.push(nuevoUsuario);
    //GUuardar el arrey en localStorage
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    //mostar los usuarios en la salida
    mostrarUsuarios();
    //limpiar el formulario
    form.reset();

});

function mostrarUsuarios() {
    salida.textContent = JSON.stringify(usuarios, null, 2);
}
//Evento para poder descargar el JSON
descargarBtn.addEventListener('click', 
    function() {
        const contenidoJSON = JSON.stringify(usuarios, null, 2);
        //creacion de un blob con el contenido JSON
        //Blob es un objeto que representa un archivo de datos, en este caso el contenido JSON´+
        const blob = new Blob([contenidoJSON], {type: 'application/json'});
        //Crear un enlace temporal para descargar el blob
        const url = URL.createObjectURL(blob);
        //crear un enlace de descarga <a> y simular un clic para descargar el archivo
        const a = document.createElement('a');
        a.href = url;
        a.download = 'usuarios.json';
        a.click(); //se ejecuuta el click para iniciar la descarga
        //liberar el objeto URL después de la descarga
        URL.revokeObjectURL(url);

    
});