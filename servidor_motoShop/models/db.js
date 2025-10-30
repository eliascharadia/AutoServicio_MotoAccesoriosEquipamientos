//'promise' permite interactuar de manera asincronica con la db
const mysql = require('mysql2/promise'); 

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'productos'
});

(async () => {
    try {
        
        const connection = await db.getConnection();
        console.log('Conexión a la base de datos establecida. ');
        connection.release(); //liberar la conexion
    } catch (error) {
        console.error('Error al conectar a la base de datos:', error);
    }
})();

module.exports = db;