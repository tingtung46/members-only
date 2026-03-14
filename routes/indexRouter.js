const { Router } = require("express");
const indexRouter = Router();
const pageController = require("../controllers/pageController");
const authController = require("../controllers/authController");

indexRouter.get("/", pageController.welcomePageGet);

indexRouter.get("/sign-up", pageController.signUpGet);
indexRouter.post("/sign-up", pageController.signUpPost);

indexRouter.get("/log-in", pageController.logInGet);
indexRouter.post("/log-in", pageController.logInPost);

indexRouter.get("/log-out", pageController.logOutGet);

indexRouter.get("/home", authController.isAuth, pageController.homeGet);
indexRouter.get("/admin", authController.isAdmin, pageController.adminGet);

indexRouter.get("/membership", pageController.membershipGet);
indexRouter.post("/membership", pageController.membershipPost);

module.exports = indexRouter;
