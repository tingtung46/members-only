const express = require("express");
const path = require("node:path");
const app = express();
const indexRouter = require("./routes/indexRouter");
const assetsPath = path.join(__dirname, "public");
const session = require("express-session");
const pgSession = require("connect-pg-simple");
const pool = require("./db/pool");
require("dotenv").config();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use(express.static(assetsPath));

app.use("/", indexRouter);

app.use(
  session({
    store: new pgSession({
      pool,
      tableName: "session",
    }),
    saveUninitialized: false,
    resave: false,
    secret: process.env.COOKIE_SECRET,
    cookie: { maxAge: 30 * 24 * 60 * 60 * 1000 },
  }),
);

app.use((err, req, res, next) => {
  res.status(err.statusCode || 500).send(err.message);
});

app.listen(3000);
