import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  user: process.env.USER,
  host: process.env.HOST,
  database: process.env.DATABASE,
  port: process.env.DBPORT,
  password: process.env.PASSWORD,
});

pool
  .connect()
  .then((client) => {
    console.log("Connected to PostgreSQL database ");
    client.release();
  })
  .catch((err) => console.error("Connection error", err.stack));

export default pool;
