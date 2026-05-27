require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Bug = require("./models/bug.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const multer = require("multer");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const passportLocalMongoose = require("passport-local-mongoose");
const flash = require("connect-flash");
const User = require("./models/user");

const bugRoutes = require("./routes/bug.js");
const userRoutes = require("./routes/user.js");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")));



mongoose.connect(process.env.MONGO_URL)
.then (() => console.log("DB is connected"))
.catch(err => console.log(err));



// session config
app.use(session({
    secret: "mysupersecretcode",
    resave: false,
    saveUninitialized: false
}));

app.use(flash());

// passport init
app.use(passport.initialize());
app.use(passport.session());

// strategy
passport.use(new LocalStrategy(User.authenticate()));

// serialize / deserialize
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.currentUser = req.user;
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error"); 
    
    next();
});




app.use("/bugs", bugRoutes); 
app.use("/", userRoutes);



//page not found
app.use( (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});

 //Error handling
app.use((err, req, res, next) => {
    let {statusCode = 500, message= "Something Went Wrong!"} = err;
    res.status(statusCode).render("error.ejs", {message});
});

/*app.use((err, req, res, next) => {
    console.log("ERROR:", err);

    const msg = err?.message?.trim();

    if (msg) {
        req.flash("error", msg);
    } else {
        req.flash("error", "Something went wrong");
    }

    res.redirect("/bugs");
});*/

app.get("/", (req, res) => {
    res.redirect("/bugs");
})

app.listen(8080, () => {
    console.log("server is listening to port 8080");
});