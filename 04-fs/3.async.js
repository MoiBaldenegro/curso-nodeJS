const fs = require("node:fs");
// usamos la forma asincrona con readFile a secas
// este metodo acepta un callback que ejecuta cuando termina

fs.readFile("./texto-uno.txt", "utf-8", (error, texto)=> {
    console.log(texto);
});
fs.readFile("./texto-dos.txt", "utf-8", (error, text)=>{
    console.log(text);
});

function main(){
    console.log("ACCION ENTRE LA LECTURA DE AMBOS TEXTOS");
    console.log("ACA ESTAMOS FINALIZANDO TODA LA EJECUCION");
}

main();