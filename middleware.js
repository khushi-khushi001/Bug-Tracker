const Bug = require("./models/bug");

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.flash("error", "LogIn first!");
        return res.redirect("/login");
    }
    next();
};

module.exports.isAuthor = async (req, res, next) => {
    const { id } = req.params;
    const bug = await Bug.findById(id);

    if(!req.user) {
        req.flash("error", "Login required");
        return res.redirect("/login");
    }

    if (bug.author.equals(req.user._id) || 
     req.user.role === "Admin",
     req.user.role === "Developer") {
        return next();
    }
    
    req.flash("error", "Sorry! You don't have Permission");
     res.redirect("/bugs");
};

/*module.exports.isAdmin = (req, res, next) => {
    if(req.user && req.user.role === "Admin"){
        return next();
    }

    req.flash("error", "Access Denied");
    res.redirect("/bugs");
};*/