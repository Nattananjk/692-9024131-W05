import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "ws_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function executeQuery<T>(query: string, values?: unknown[]): Promise<T[]> {
  try {
    const [rows] = await pool.execute(query, values);
    return rows as T[];
  } catch (error) {
    console.error("Database query error:", error);
    throw new Error("Failed to execute database query.");
  }
}

export default pool;