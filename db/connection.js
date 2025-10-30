const mariadb = require("mariadb");

const pool = mariadb.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'login',
    connectionLimit: 5
});

module.exports=pool;

pool.getConnection()
  .then(conn => {
    console.log("✅ Conexión a MariaDB exitosa");
    conn.release();
  })
  .catch(err => {
    console.error("❌ Error al conectar a la base de datos:", err);
  });