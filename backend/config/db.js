require('dotenv').config();
const mysql = require('mysql2');


const db = mysql.createConnection({
host: process.env.DB_HOST,
user: process.env.DB_USER,
password: process.env.DB_PASS
});


// connect and ensure database exists, then changeUser
db.connect((err) => {
if (err) {
console.error('❌ Gagal konek ke MySQL:', err);
process.exit(1);
}
console.log('✅ Koneksi MySQL berhasil');


db.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`, (err) => {
if (err) throw err;
db.changeUser({ database: process.env.DB_NAME }, (err) => {
if (err) throw err;
console.log(`📦 Menggunakan database: ${process.env.DB_NAME}`);
});
});
});


module.exports = db;