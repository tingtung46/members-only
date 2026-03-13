const isAuth = (req, res, next) => {
  req.isAuthenticated() ? next() : res.status(401).render("./error/error");
};

const isAdmin = (req, res, next) => {
  req.isAuthenticated() && req.user.admin
    ? next()
    : res.status(401).render("./error/error");
};

module.exports = {
  isAuth,
  isAdmin,
};
