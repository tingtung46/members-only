const pool = require("./pool");

async function getAllMsgs() {
  const { rows } = await pool.query("SELECT * FROM messages ORDER BY id DSC");
  return rows;
}

async function addUser(
  firstname,
  lastname,
  username,
  password,
  membership,
  isAdmin,
) {
  await pool.query(
    "INSERT INTO users (firstname, lastname, username, password, membership, isAdmin) VALUES ($1, $2, $3, $4, $5)",
    [firstname, lastname, username, password, membership, isAdmin],
  );
}

async function getUserByUsername(username) {
  const { rows } = await pool.query("SELECT * FROM users WHERE username = $1", [
    username,
  ]);
  return rows;
}

async function getUserById(userId) {
  const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [
    userId,
  ]);
  return rows;
}

async function addMsg(author, date, title, msg) {
  await pool.query(
    "INSERT INTO messages (author, date, title, msg) VALUES ($1, $2, $3, $4)",
    [author, date, title, msg],
  );
}

async function deleteMsg(id) {
  await pool.query("DELETE FROM messages WHERE id = $1", [id]);
}

module.exports = {
  addUser,
  addMsg,
  getAllMsgs,
  getUserByUsername,
  getUserById,
  deleteMsg,
};
