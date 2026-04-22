//arreglo donde se guardam los productos que el cliente va agregando al carrito
const carrito =[];
//definimos la clase de productos que se van a vender
class Producto {
    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }
}
//funcion para agregar productos al carrito
function agregarProducto(carrito, producto, cantidad){
    //buscamos si el producto ya esta en el carrito 
    const indice = carrito.findIndex((item) => item.producto.nombre === producto.nombre);
    if (indice !== -1) {
        //si el producto ya esta en el carrito de compras, se actualiza la cantidad
        carrito[indice].cantidad += cantidad;
    } else {
        //si el producto no esta en el carrito de compras, se agrega en el carrito
        carrito.push({ producto, cantidad: cantidad });
    }
    //actualizar la vista del carrito de compras
    mostrarCarrito(carrito); 
}
//funcion para mostrar el carrito de compras
function mostrarCarrito(carrito){
   const listaCarrito = document.getElementById("carrito");
    listaCarrito.innerHTML = ""; //Limpiar carrito

    carrito.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.producto.nombre} - ${item.cantidad} - $${item.producto.precio * item.cantidad}`;
        listaCarrito.appendChild(li);
    }
    );
}

//evento para agregar productos al carrito de compras 
document.getElementById("formulario"). addEventListener('submint', 
    function(event){
        event.preventDefault(); //evitar que el formulario se envie y se recargue
        const nombreProducto = document-getElementById("nombre").value;
        const precioProducto = parseFloat(document.getElementById("precio").value);
        const cantidadProducto = parseInt(document.getElementById("cantidad").value);
        //crear un nuevo objeto de producto con los datos del formulario
        const producto = new Producto(nombreProducto, precioProducto);
        //agregar el producto al carrito de compras
        agregarProducto(carrito, producto, cantidadProducto);
        document.getElementById("formulario").reset ();
});

//adaptar el programa para que se modifique la cantidad de fruta y no el precio 
