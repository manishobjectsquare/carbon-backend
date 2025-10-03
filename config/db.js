require("dotenv").config();
const { Pool } = require("pg");

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: "ha5Ej3sb74ib",
  port: process.env.DB_PORT,
});

pool
  .connect()
  .then(() => console.log("🟢 Connected to PostgreSQL"))
  .catch((err) => console.error("🔴 Connection error", err));

// const addOrganization = async () => {
//   const query = {
//     text: "SELECT add_organization($1, $2, $3, $4, $5, $6, $7)",
//     values: [
//       "Vedanta Aluminium",
//       "Vedanta Aluminium Ltd.",
//       "Metals",
//       "India",
//       "subsidiary",
//       null,
//       "REG1234",
//     ],
//   };
//   const result = await pool.query(query);
//   console.log("New Org ID:", result.rows[0].add_organization);
// };
// addOrganization();

module.exports = pool;
