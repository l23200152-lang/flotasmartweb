const mysql = require('mysql2');

const poolConexiones = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
    queueLimit: 0,
    charset: 'utf8mb4'
});

poolConexiones.getConnection((error, conexion) => {
    if (error) {
        console.error("❌ Error conexión DB:", error);
        return;
    }

    console.log("✅ Conectado a MySQL Railway");
    conexion.release();
});

module.exports = poolConexiones;
