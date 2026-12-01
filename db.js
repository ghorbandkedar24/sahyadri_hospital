
const mysql = require('mysql2');

// MySQL Connection Pool
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'kedar@123',
    database: 'sahyadri_hospital',
    port: 3307,
    ssl: false,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    allowPublicKeyRetrieval: true
});

// Check Database Connection
db.getConnection((err, connection) => {

    if (err) {
        console.log("Database Connection Failed:", err.message);
        return;
    }

    console.log("MySQL Database Connected Successfully!");

    connection.release();

});

module.exports = db;
