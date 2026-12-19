require("dotenv").config();
require("reflect-metadata");
const express = require("express");
const session = require("express-session")
const passport = require("passport");
const path = require("path");
const storeRoutes = require("./routes/Store");
const databaseRoutes = require("./routes/Database");
const { requestLogger } = require("./middleware/logger");
const { runServer, mongoosePromise } = require("./startApp");
const { MongoStore } = require("connect-mongo")

const app = express();
const PORT = process.env.PORT || 3000;

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store:MongoStore.create({clientPromise:mongoosePromise.then(m=>m.connection.getClient())}),
  rolling: true,
  cookie: {maxAge: 10 * 60 * 1000}
}));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(requestLogger);

app.use((req,res,next)=>{
  res.locals.user = req.user?.name || null
  next();
});

app.get("/logout",(req,res)=>{
  req.logOut((err)=>{
    if(err){
      console.log(err)
    }else{
      res.redirect("/");
    }
  })
});

app.get("/auth/google",passport.authenticate("google",{
  successRedirect:"/products",
  failureRedirect:"/cart",
  keepSessionInfo:true
}));

app.get("/", (req,res) => {
  res.render("index", {title: "Homepage"})
});

app.use("/store", storeRoutes);
app.use("/database", databaseRoutes);

runServer(app, PORT).catch(e => console.log(e));
