const pool = require("./pool");

async function getAllMsgs() {
  const { rows } = await pool.query("SELECT * FROM messages ORDER BY id ASC");
  return rows;
}

async function addUser(firstname, lastname, username, password, isAdmin) {
  await pool.query(
    "INSERT INTO users (firstname, lastname, username, password, admin) VALUES ($1, $2, $3, $4, $5)",
    [firstname, lastname, username, password, isAdmin],
  );
}

async function getUserByUsername(username) {
  const { rows } = await pool.query("SELECT * FROM users WHERE username = $1", [
    username,
  ]);
  return rows[0];
}

async function getUserById(userId) {
  const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [
    userId,
  ]);
  return rows[0];
}

async function addMsg(author, date, title, msg) {
  await pool.query(
    "INSERT INTO messages (author, date, title, message) VALUES ($1, $2, $3, $4)",
    [author, date, title, msg],
  );
}

async function deleteMsg(id) {
  await pool.query("DELETE FROM messages WHERE id = $1", [id]);
}

async function changeMembership(id, membership) {
  await pool.query("UPDATE users SET membership = $2 WHERE id = $1", [
    id,
    membership,
  ]);
}

module.exports = {
  addUser,
  addMsg,
  getAllMsgs,
  getUserByUsername,
  getUserById,
  deleteMsg,
  changeMembership,
};
