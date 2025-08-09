const os = require("node:os");

function printOsInfo(){

    //nombre version del sistema operativo
    const platform = os.platform();

    // version del sistema
    const release = os.release();

    // arquitectura del sistyema
    const arch = os.arch();

    // numero de cpus que tenemos
    const cpus = os.cpus();

    // modelo del cpu
    const cpuModel = cpus[0].model;

    // memoria libre
    const freemem = os.freemem() / 1024 / 1024;

    //memoria total
    const totalmem = os.totalmem() / 1024 / 1024;

    // El return de la función crea el mensaje completo
  return `
    --- Reporte de Información del Sistema Operativo ---
    
    Plataforma: ${platform}
    Versión del Sistema: ${release}
    Arquitectura: ${arch}
    
    --------------------------------------------------
    
    Modelo de CPU: ${cpuModel}
    Número de Núcleos: ${cpus.length}
    
    --------------------------------------------------
    
    Memoria Total: ${totalmem} MB
    Memoria Libre: ${freemem} MB
  `;

}

console.log(printOsInfo());
