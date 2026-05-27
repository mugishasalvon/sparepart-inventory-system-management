const mysql = require('mysql2');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',       // change to your MySQL password
  database: 'spare_parts_db',
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool.promise();
