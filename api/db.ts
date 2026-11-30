import mysql from 'mysql2/promise';

// A conexão é criada no servidor. Nunca importe este arquivo no React.
export const pool = mysql.createPool({
  host: process.env.MYSQL_HOST ?? process.env.TIDB_HOST,
  port: Number(process.env.MYSQL_PORT || process.env.TIDB_PORT || 3306),
  user: process.env.MYSQL_USER ?? process.env.TIDB_USER,
  password: process.env.MYSQL_PASSWORD ?? process.env.TIDB_PASSWORD,
  database: process.env.MYSQL_DATABASE ?? process.env.TIDB_DATABASE,
  waitForConnections: true,
  connectionLimit: 5,
});
