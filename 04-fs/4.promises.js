const fs = require("node:fs/promises");

fs.readFile("./texto-uno.txt", "utf-8").then((text)=> {
    console.log(text);
})
fs.readFile("./texto-dos.txt", "utf-8").then((text)=> {
    console.log(text);
})

function main(){
    console.log("ACCION ENTRE LA LECTURA DE AMBOS TEXTOS");
    console.log("ACA ESTAMOS FINALIZANDO TODA LA EJECUCION");
}

main();