const fs = require("node:fs");
const { promisify } = require("node:util");

// promisify para utilizar promesas cuando no se tienje soporte

const readFileWithPromisy = promisify(fs.readFile);


readFileWithPromisy("./texto-uno.txt", "utf-8").then((text)=> {
    console.log(text);
})
readFileWithPromisy("./texto-dos.txt", "utf-8").then((text)=> {
    console.log(text);
})

function main(){
    console.log("ACCION ENTRE LA LECTURA DE AMBOS TEXTOS");
    console.log("ACA ESTAMOS FINALIZANDO TODA LA EJECUCION");
}

main();