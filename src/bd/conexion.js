require('dotenv').config({ quiet: true });

const mysql = require('mysql2');

const host = process.env.DB_HOST || '127.0.0.1';
const port = Number(process.env.DB_PORT) || 3307;
const user = process.env.DB_USER || 'root';
const password = process.env.DB_PASSWORD || '';
const database = process.env.DB_NAME || 'flotasmart';
const connectionLimit = Number(process.env.DB_CONNECTION_LIMIT) || 10;

const poolConexiones = mysql.createPool({
    host,
    port,
    user,
    password,
    database,
    waitForConnections: true,
    connectionLimit,
    queueLimit: 0,
    charset: 'utf8mb4'
});

poolConexiones.getConnection((error, conexion) => {
    if (error) {
        console.error(`Error al conectar a MySQL (${host}:${port}/${database}):`, error.message);
        return;
    }

    console.log(`Conexion MySQL lista en ${host}:${port}/${database}`);
    conexion.release();
});

module.exports = poolConexiones;
