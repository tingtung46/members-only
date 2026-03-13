const { Router } = require("express");
const indexRouter = Router();
const pageController = require("../controllers/pageController");

indexRouter.get("/", pageController.welcomePageGet);

indexRouter.get("/sign-up", pageController.signUpGet);
indexRouter.post("/sign-up", pageController.signUpPost);

indexRouter.get("/home", pageController.homeGet);

indexRouter.get("/membership", pageController.membershipGet);

module.exports = indexRouter;
