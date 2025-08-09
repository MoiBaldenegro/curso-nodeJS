const fs = require("node:fs/promises");



async function main(){

    Promise.all([
        await fs.readFile("./texto-uno.txt", "utf-8"),
        await fs.readFile("./texto-DOS.txt", "utf-8")
    ]).then(([textoUno, textoDos]) => {
        console.log(textoUno);
        console.log(textoDos);
    })
    console.log("ACCION ENTRE LA LECTURA DE AMBOS TEXTOS");
    console.log("ACA ESTAMOS FINALIZANDO TODA LA EJECUCION");
}

main();