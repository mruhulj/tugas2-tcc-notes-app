const mysql = require('mysql2');

const db = mysql.createPool({
  host: '34.50.96.182',
    // host: '103.148.200.145',
  user: 'ruhul',
  password: 'Ruhul123!', // Notes-123230046
  database: 'notes_db'
});

// db.connect((err) => {
//   if (err) {
//     console.error('Gagal koneksi ke database:', err);
//     return;
//   }
//   console.log('Berhasil konek ke MySQL!');
// });
// Test koneksi
db.getConnection((err, connection) => {
  if (err) {
    console.error('Gagal koneksi ke database:', err);
    return;
  }
  console.log('Berhasil konek ke MySQL Cloud SQL!');
  connection.release();
});
module.exports = db;
