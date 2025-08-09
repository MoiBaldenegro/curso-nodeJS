const fs = require("node:fs");

const fileStats = fs.statSync("./texto-uno.txt");

function main(){
    console.log(fileStats.isFile());
    console.log(fileStats.isDirectory());
    console.log(fileStats.isSymbolicLink());
    console.log(fileStats.size);
};

main();