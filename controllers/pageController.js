const db = require("../db/query");
const passport = require("passport");
const bcrypt = require("bcryptjs");

const welcomePageGet = async (req, res) => {
  const messages = await db.getAllMsgs();
  const user = await req.user;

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

    res.redirect("/log-in");
  } catch (err) {
    next(err);
  }
};

const homeGet = async (req, res) => {
  const messages = await db.getAllMsgs();
  const user = await req.user;

  res.render("home", { user, msgs: messages });
};

const membershipGet = async (req, res) => {
  const user = await req.user;

  res.render("membership", { user });
};

const adminGet = async (req, res) => {
  const messages = await db.getAllMsgs();
  const user = await req.user;

  res.render("admin", { user, msgs: messages });
};

const logInGet = (req, res) => {
  res.render("log-in");
};

const logInPost = passport.authenticate("local", {
  successRedirect: "/home",
  failureRedirect: "/log-in",
});

const logOutGet = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.render("log-out");
  });
};

module.exports = {
  welcomePageGet,
  signUpGet,
  signUpPost,
  logInGet,
  logInPost,
  logOutGet,
  homeGet,
  adminGet,
  membershipGet,
};
