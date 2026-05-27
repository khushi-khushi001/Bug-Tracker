const express = require("express");
const router = express.Router();
const Bug = require("../models/bug");
const User = require("../models/user");
const {isLoggedIn, isAuthor} = require("../middleware");

// INDEX
router.get("/", async (req, res) => {
    try {
        let filter = {};

        // 🔥 ONLY apply filter if REAL value exists
        if (req.query.status && req.query.status.trim() !== "") {
            filter.status = req.query.status;
        }

        if (req.query.search && req.query.search.trim() !== "") {
            filter.title ={
               $regex: req.query.search,
               $options:"i"
            } ;
        }


        const bugs = await Bug.find(filter).populate("author").populate("assignedTo");

        res.render("bugs/index", { bugs,
            search: req.query.search || ""
         });

    } catch (err) {
        console.log(err);
        res.redirect("/bugs");
    }
});

// create 
router.get("/new",isLoggedIn, async(req, res) => {
    const users = await User.find({role: "Developer"});

    //const developers = await User.find({role: "Developer"});

    console.log("Users", users);
    res.render("bugs/new", {users});
});

router.post("/", isLoggedIn, async(req, res) => {

    const newBug = new Bug(req.body.bug);
    newBug.author = req.user._id;

    newBug.assignedTo = req.body.bug.assignedTo || null;


    await newBug.save();

    console.log("Assigned:", req.body.assignedTo);

    req.flash("success", "New Bug Created");
    res.redirect("/bugs");
});

router.get("/dashboard", async (req, res) => {
    try {
        const total = await Bug.countDocuments({});
        const open = await Bug.countDocuments({ status: "Open" });
        const progress = await Bug.countDocuments({ status: "In Progress" });
        const closed = await Bug.countDocuments({ status: "Closed" });

        res.render("bugs/dashboard", {
            total,
            open,
            progress,
            closed
        });

    } catch (err) {
        console.log(err);
        res.redirect("/bugs");
    }
});

// EDIT
router.get("/:id/edit", isLoggedIn, isAuthor, async (req, res) => {
    const { id } = req.params;
    const bug = await Bug.findById(id);
    res.render("bugs/edit", { bug });
});

// UPDATE
router.put("/:id", isLoggedIn, isAuthor, async (req, res) => {
    const { id } = req.params;

    await Bug.findByIdAndUpdate(id, req.body.bug);

    req.flash("success", "Bug Updated Successfully!");
    res.redirect("/bugs");
});

// DELETE
router.delete("/:id", isLoggedIn, isAuthor, async (req, res) => {
    const { id } = req.params;

    await Bug.findByIdAndDelete(id);

    res.redirect("/bugs");
});

// SHOW
router.get("/:id", async (req, res) => {
    const bug = await Bug.findById(req.params.id)
        .populate("author"); // 🔥 important

    res.render("bugs/show", {bug});
});



module.exports = router;