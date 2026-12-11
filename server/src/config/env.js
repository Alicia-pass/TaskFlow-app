// Importa la librería dotenv para cargar variables de entorno desde un archivo .env
const dotenv = require('dotenv');

// Cargar las variables del archivo .env
dotenv.config();

// Comprobar que existe el puerto
if (!process.env.PORT) {
    throw new Error('El puerto no está definido');
}

// Permite que se utilize el puerto en otros archivos
module.exports = {
    PORT: process.env.PORT
};