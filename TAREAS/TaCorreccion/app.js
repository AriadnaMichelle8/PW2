// --- Estado de la aplicación ---
let dbUsuarios = []; // Cambiado de 'usuario' a 'dbUsuarios'

// Referencias a la interfaz (DOM)
const formulario = document.getElementById('formUsuario');
const contenedorTabla = document.getElementById('tablaUsuarios');
const selectorArchivos = document.getElementById('importarJSON');
const botonExportar = document.getElementById('descargarBtn');

/**
 * Genera un ID único basado en el valor más alto actual
 */
const crearNuevoId = () => {
    if (dbUsuarios.length === 0) return 1;
    const ids = dbUsuarios.map(item => item.id);
    return Math.max(...ids) + 1;
};

// --- Gestión de Eventos ---

// Registro de nuevos integrantes
formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    
    const campoNombre = document.getElementById('nombre').value.trim();
    const campoEmail = document.getElementById('correo').value.trim();

    const nuevoRegistro = {
        id: crearNuevoId(),
        nombre: campoNombre,
        email: campoEmail
    };

    dbUsuarios.push(nuevoRegistro);
    formulario.reset();
    renderizarTabla();
});

/**
 * Dibuja la tabla de usuarios en el HTML
 */
function renderizarTabla() {
    contenedorTabla.innerHTML = ''; // Limpiar contenido previo
    
    dbUsuarios.forEach((obj, posicion) => {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td><strong>${obj.id}</strong></td>
            <td contenteditable="true" class="edit-cell" onblur="actualizarDato(${posicion}, 'nombre', this.textContent)">${obj.nombre}</td>
            <td contenteditable="true" class="edit-cell" onblur="actualizarDato(${posicion}, 'email', this.textContent)">${obj.email}</td>
            <td>
                <button class="btn-borrar" onclick="quitarUsuario(${obj.id})">Eliminar</button>
            </td>
        `;
        contenedorTabla.appendChild(tr);
    });
}

// Función para procesar la edición (Tarea: Opción de edición)
function actualizarDato(index, propiedad, valorNuevo) {
    dbUsuarios[index][propiedad] = valorNuevo.trim();
    console.log("Sistema actualizado:", dbUsuarios);
}

// Eliminar un registro por su identificador
function quitarUsuario(idABuscar) {
    const confirmacion = confirm('¿Confirmas que deseas borrar este registro?');
    if (confirmacion) {
        dbUsuarios = dbUsuarios.filter(u => u.id !== idABuscar);
        renderizarTabla();
    }
}

// --- Persistencia y Archivos ---

// Carga de datos desde un archivo local
selectorArchivos.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const jsonCargado = JSON.parse(event.target.result);
            if (Array.isArray(jsonCargado)) {
                dbUsuarios = jsonCargado;
                renderizarTabla();
            }
        } catch (err) {
            alert("Error: El archivo no tiene un formato válido.");
        }
    };
    reader.readAsText(file);
});

// Guardar información en formato JSON
botonExportar.onclick = () => {
    const dataStr = JSON.stringify(dbUsuarios, null, 4); // 4 espacios para que se vea ordenado
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const linkDescarga = document.createElement('a');
    
    linkDescarga.href = URL.createObjectURL(dataBlob);
    linkDescarga.download = 'respaldo_usuarios.json';
    linkDescarga.click();
    
    URL.revokeObjectURL(linkDescarga.href);
};
