#! /usr/bin/env node

const { Client } = require("pg");
require("dotenv").config();

const { USERNAME, PASSWORD } = process.env;
const SQL = `
CREATE TABLE IF NOT EXISTS users ( 
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  user_id VARCHAR ( 255 ),
  firstname VARCHAR ( 255 ),
  lastname VARCHAR ( 255 ),
  username VARCHAR ( 255 ),
  password VARCHAR ( 255 ),
  membership BOOLEAN NOT NULL DEFAULT FALSE,
  admin BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  author VARCHAR ( 255 ),
  date VARCHAR ( 255 ),
  title VARCHAR ( 255 ),
  message VARCHAR ( 255 )
);
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: `postgresql://${USERNAME}:${PASSWORD}@localhost:5432/members_only`,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
