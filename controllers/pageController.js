const db = require("../db/query");

const welcomePageGet = async (req, res) => {
  const messages = await db.getAllMsgs();

  res.render("index", { msgs: messages });
};

const signUpGet = (req, res) => {
  res.render("sign-up");
};

const signUpPost = async (req, res) => {
  const { firstname, lastname, username, password, admpass } = req.body;
  const admPasscode = process.env.PASSCODE;
  let isAdmin = false;

  if (admpass === admPasscode) {
    isAdmin = true;
    await db.addUser(firstname, lastname, username, password, isAdmin);
  } else {
    await db.addUser(firstname, lastname, username, password, isAdmin);
  }

  redirect("/home");
};

module.exports = {
  welcomePageGet,
  signUpGet,
  signUpPost,
};
