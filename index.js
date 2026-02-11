const fs = require('fs');
const data = fs.readFileSync('fictional_characters_db_v2.csv', 'utf8');

//Convertir el contenido a un Array 
const lines = data.split('\n');

// Extraemos cabeceras  
const headers = lines[0].split(',');

const arrayData = [];

for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(';');
    if (values.length === headers.length) {
        const obj = {};
        for (let j = 0; j < headers.length; j++) {
            obj[headers[j]] = values[j];
        }
        arrayData.push(obj);
    }
}

//Generar archivo JSON
const jsonString = JSON.stringify(arrayData, null, 2);

fs.writeFileSync('datos.json', jsonString);

console.log('Se ha generado el archivo datos.json');