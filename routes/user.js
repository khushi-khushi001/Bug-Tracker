const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/user");

// SIGNUP FORM
router.get("/signup", (req, res) => {
    res.render("users/signup");
});

// SIGNUP LOGIC
router.post("/signup", async (req, res , next ) => {
    try {
        const { username, password , email, role} = req.body;

        const newUser = new User({ username, email, role });
        const registeredUser = await User.register(newUser, password);

        req.login(registeredUser, err => {
            if (err) {
                
                return next(err);
            }
            req.flash("success", "Welcome to Bug Tracker!");
            res.redirect("/bugs");
        });

    } catch (e) {
        req.flash("error", e.message );
        res.redirect("/signup");
    }
});

// LOGIN FORM
router.get("/login", (req, res) => {
    res.render("users/login");
});

// LOGIN LOGIC
router.post("/login", 
    passport.authenticate("local", {
        failureRedirect: "/login",
        failureFlash:true
    }), 
    (req, res) => {
        req.flash("success", "Welcome back!");
        res.redirect("/bugs");
    }
);

// LOGOUT
router.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) return next(err);

        req.flash("success", "Logged out successfully!");
        res.redirect("/bugs");
    });
});

module.exports = router;