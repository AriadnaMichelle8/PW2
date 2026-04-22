function agregarPantalla(value){
    document.getElementById("pantalla").value += value; 
}

function LimpiarPantalla(){
    document.getElementById("pantalla").value = "";
}
function calcularResultado(){
    var resultado = eval(document.getElementById("pantalla").value);
    document.getElementById("pantalla").value = resultado;
}

document.addEventListener('keydown', function(event) {
    const tecla = event.key;

    if (/[0-9]/.test(tecla) || ['+', '-', '*', '/'].includes(tecla)) {
        agregarPantalla(tecla);
    }
    if (tecla === '.') {
        agregarPantalla('.');
    }
    if (tecla === 'Enter') {
        event.preventDefault();
        calcularResultado();
    }
    if (tecla === 'Escape') {
        LimpiarPantalla();
    }
    
    if (tecla === 'Backspace') {
        let actual = document.getElementById("pantalla").value;
        document.getElementById("pantalla").value = actual.slice(0, -1);
    }
});
