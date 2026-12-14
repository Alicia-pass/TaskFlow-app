// Importar el puerto
const {PORT} = require('./config/env');

const app = require('./app');

//Iniciar el servidor local
app.listen(PORT, () => {
    console.log(`Servidor TaskFlow funcionando en el puerto ${PORT}`);
});
