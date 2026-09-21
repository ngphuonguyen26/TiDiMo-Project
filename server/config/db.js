const mysql = require('mysql2/promise');
require('dotenv').config();

//tao pool ket noi
const pool= mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'tidimo_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0

});

//kiem tra ket noi khi server khoi dong
const checkConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('Ket noi MySQL thanh cong toi database: ', process.env.DB_NAME);
        connection.release();

    } catch (error) {
        console.error('Loi ket noi MySQL: ', error.message);
    }
};

checkConnection();

module.exports = pool;