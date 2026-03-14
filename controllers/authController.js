const isAuth = (req, res, next) => {
  req.isAuthenticated() ? next() : res.status(401).render("./error/error");
};

const isAdmin = async (req, res, next) => {
  const user = await req.user;

  req.isAuthenticated() && user.admin
    ? next()
    : res.status(401).render("./error/error");
};

module.exports = {
  isAuth,
  isAdmin,
};
