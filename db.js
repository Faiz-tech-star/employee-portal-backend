const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "employee-db",
  database: "employees",
  password: "admin123",
  port: 5432,
});

module.exports = pool;
