const { Router } = require("express");
const indexRouter = Router();
const passport = require("passport");
const pageController = require("../controllers/pageController");
const authController = require("../controllers/authController");

indexRouter.get("/", pageController.welcomePageGet);

indexRouter.get("/sign-up", pageController.signUpGet);
indexRouter.post("/sign-up", pageController.signUpPost);

indexRouter.get("/log-in", pageController.logInGet);
indexRouter.post(
  "/log-in",
  passport.authenticate("local", { failureRedirect: "/log-in" }),
  pageController.logInPost,
);

indexRouter.get("/log-out", pageController.logOutGet);

indexRouter.get("/home", authController.isAuth, pageController.homeGet);
indexRouter.get("/admin", authController.isAdmin, pageController.adminGet);

indexRouter.get("/message", pageController.addMsgGet);
indexRouter.post("/message", pageController.addMsgPost);

indexRouter.post("/:id/message/delete", pageController.delMsg);

indexRouter.get("/membership", pageController.membershipGet);
indexRouter.post("/membership", pageController.membershipPost);

module.exports = indexRouter;
