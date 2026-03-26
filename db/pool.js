const { Pool } = require("pg");
require("dotenv").config();

const { PGHOST, PGUSER, PGDATABASE, PGPASSWORD } = process.env;

module.exports = new Pool({
  host: PGHOST,
  user: PGUSER,
  database: PGDATABASE,
  password: PGPASSWORD,
  port: 5432,
  ssl: {
    require: true,
  },
});
