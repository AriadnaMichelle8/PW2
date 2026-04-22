//variables globales
//arreglo donde se alamcenan los usuarios registrados
let usuarios = [];
//obteneer referencia del DOM a los elementos del HTML principales
const form = document.getElementById('formUsuario');
const tabla = document.getElementById('tablaUsuarios');
const inputArchivo = document.getElementById('importarJSON');
const BtnDescargar = document.getElementById('descargarBtn');
function generarID(){
    return usuarios.length > 0 ? Math.max(...usuarios.map(u => u.id)) + 1 : 1;
}
//funcion para agregar un nuevo usuario
form.addEventListener('submint',
    function(e){
        e.preventDefault(); // evitar recarga de pagina
        //obetener los valores de los campos del formulario
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        //agregar nuevo usuario al array con id generado
        usuarios.push({id: generarID(), nombre, email()});
        mostrarUsuarios(); // actualizar la tabla
        form.reset(); // limpiar el formulario
    
});
//Funciones de visuliazacion
// mostar todos los usuarios en la tabla, recorrer cada usuario dentro del array y crearun afila en la tabla con sus datos y un boton de eliminar¿+
//recorrer cada usuario dentrio del array y crear una fila en la tabla con sus datos y un boton de eliminar
//crear la fila con los datos del usuario y eliminacion de cada usuario
//agregar boton para eliminar el usuario y asignar evento para eliminarlo del array y actualizar la tabla
function mostrarUsuarios(){
    tabla.innerHTML = '';
    usuarios.forEach((user, index) => { // limpiar la tabla antes de mostrar los usuarios
    //por cada usuario en el array se crea una fila en la tabla con sus datos y un boton de eliminar
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${user.id}</td>
        td contenteditable onblur ="editarCampo(${index}, 'nombre', this.textContent)">${user.nombre}</td>
        <td contenteditable onblur="editarCampo(${index}, '', this.textContent)">${user.email}</td>
        <td><button onclick="eliminarUsuario(${index})">Eliminar</button></td>
    `;
    tabla.appendChild(row);
});
}
//funcion de eliminar usuario
function eliminarUsuario(index){
    if( confirm ('¿Estas seguro de eliminar este usuario?')){
        usuarios.splice(index, 1);  
        mostrarUsuarios(); // actualizar la tabla
    }
}

inputArchivo.addEventListener('change',
    function(e){
    const archivo = e.target.files[0];
    const lector =  new FileReader();
    lector.onload = function(e){
        try{
            const datos = JSON.parse(e.target.result); 
        } catch (error) {
            alert('Error al importar el archivo JSON: ' + error.message);

        }
    }); 
