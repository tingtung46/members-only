const db = require("../db/query");
const bcrypt = require("bcryptjs");
const { format } = require("date-fns");

const welcomePageGet = async (req, res) => {
  const messages = await db.getAllMsgs();
  const user = await req.user;

  if (user && user.admin) {
    res.redirect("/admin");
  } else if (user) {
    res.redirect("/home");
  } else {
    res.render("index", { user, msgs: messages });
  }
};

const signUpGet = (req, res) => {
  res.render("sign-up");
};

const signUpPost = async (req, res, next) => {
  const { firstname, lastname, username, password, admpass } = req.body;
  let isAdmin = false;
  const admPasscode = process.env.ADM_PASSCODE;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    if (admpass === admPasscode) {
      isAdmin = true;
      await db.addUser(firstname, lastname, username, hashedPassword, isAdmin);

      res.redirect("/log-in");
    } else if (admpass === "") {
      await db.addUser(firstname, lastname, username, hashedPassword, isAdmin);

      res.redirect("/log-in");
    } else {
      res.redirect("/sign-up");
    }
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

const membershipPost = async (req, res, next) => {
  const { membership } = req.body;
  let isMembership = false;
  const membershipPasscode = process.env.MEMBER_PASSCODE;

  try {
    const user = await req.user;

    if (membership === membershipPasscode) {
      isMembership = true;
      await db.changeMembership(user.id, isMembership);

      res.redirect("/home");
    } else {
      res.redirect("/membership");
    }
  } catch (err) {
    next(err);
  }
};

const adminGet = async (req, res) => {
  const messages = await db.getAllMsgs();
  const user = await req.user;

  res.render("admin", { user, msgs: messages });
};

const logInGet = (req, res) => {
  res.render("log-in");
};

const logInPost = async (req, res) => {
  const user = await req.user;

  user.admin ? res.redirect("/admin") : res.redirect("/home");
};

const addMsgGet = async (req, res) => {
  const user = await req.user;

  res.render("new-message", { user });
};

const addMsgPost = async (req, res) => {
  const { title, message } = req.body;
  const date = format(new Date(), "Pp");
  const user = await req.user;

  await db.addMsg(user.firstname, date, title, message);

  user.admin ? res.redirect("/admin") : res.redirect("/home");
};

const delMsg = async (req, res) => {
  const { id } = req.params;

  await db.deleteMsg(id);
  res.redirect("/admin");
};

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
  addMsgGet,
  addMsgPost,
  delMsg,
  membershipGet,
  membershipPost,
};
