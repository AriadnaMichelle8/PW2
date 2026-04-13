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