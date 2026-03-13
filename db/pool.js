const { Pool } = require("pg");
require("dotenv").config();

const { USERNAME, PASSWORD } = process.env;

module.exports = new Pool({
  host: "localhost",
  user: USERNAME,
  database: "members_only",
  password: PASSWORD,
  port: 5432,
});
