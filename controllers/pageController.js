const db = require("../db/query");

const welcomePageGet = async (req, res) => {
  const messages = await db.getAllMsgs();
  const user = req.user;

  user ? res.redirect("/home") : res.render("index", { msgs: messages });
};

const signUpGet = (req, res) => {
  res.render("sign-up");
};

const signUpPost = async (req, res, next) => {
  const { firstname, lastname, username, password, admpass } = req.body;
  let isAdmin = false;
  const admPasscode = process.env.PASSCODE;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    if (admpass === admPasscode) {
      isAdmin = true;
      await db.addUser(firstname, lastname, username, hashedPassword, isAdmin);
    } else {
      await db.addUser(firstname, lastname, username, hashedPassword, isAdmin);
    }

    res.redirect("/home");
  } catch (err) {
    next(err);
  }
};

const homeGet = async (req, res) => {
  const messages = await db.getAllMsgs();

  res.render("home", { user: req.user, msgs: messages });
};

const membershipGet = (req, res) => {
  res.render("membership", { user: req.user });
};

module.exports = {
  welcomePageGet,
  signUpGet,
  signUpPost,
  homeGet,
  membershipGet,
};
