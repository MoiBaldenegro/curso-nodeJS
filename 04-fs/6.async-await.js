const fs = require("node:fs/promises");



async function main(){

    await fs.readFile("./texto-uno.txt", "utf-8").then((text)=> {
    console.log(text);
    })

    await fs.readFile("./texto-dos.txt", "utf-8").then((text)=> {
        console.log(text);
    })
    console.log("ACCION ENTRE LA LECTURA DE AMBOS TEXTOS");
    console.log("ACA ESTAMOS FINALIZANDO TODA LA EJECUCION");
}

main();