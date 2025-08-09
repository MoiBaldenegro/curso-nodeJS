const fs = require("node:fs");
//fs.readFileSync

// En este caso primero leemos el archivo de forma sincrona y secuencial 
// En los siguientes archivos veremos asincronia
const textoUno = fs.readFileSync("./texto-uno.txt", "utf-8");
const textoDos = fs.readFileSync("./texto-dos.txt", "utf-8");

function main(){
    console.log(textoUno);
    console.log("ACCION ENTRE LA LECTURA DE AMBOS TEXTOS");
    console.log(textoDos);
    console.log("ACA ESTAMOS FINALIZANDO TODA LA EJECUCION");
}

main();