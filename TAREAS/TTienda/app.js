const carrito = [];
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
}

function agregarProducto(carrito, producto, cantidad) {
    const indice = carrito.findIndex(item => item.producto.nombre === producto.nombre && item.producto.precio === producto.precio);
    if (indice !== -1) {
        carrito[indice].cantidad += cantidad;
    } else {
        carrito.push({ producto, cantidad });
    }
    mostrarCarrito(carrito);
}

function mostrarCarrito(carrito) {
    const listaCarrito = document.getElementById('carrito');
    listaCarrito.innerHTML = '';

    carrito.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.producto.nombre} - $${item.producto.precio.toFixed(2)} x ${item.cantidad}`;
        listaCarrito.appendChild(li);
    });
}

document.getElementById('formulario').addEventListener('submit', 
    function(event) {
        event.preventDefault();
        
        const nombreProducto = document.getElementById('nombre').value.trim();
        const precioProducto = parseFloat(document.getElementById('precio').value);
        const cantidadProducto = parseInt(document.getElementById('cantidad').value);
        const producto = new Producto(nombreProducto, precioProducto);

        agregarProducto(carrito, producto, cantidadProducto);
        document.getElementById('formulario').reset();
});
