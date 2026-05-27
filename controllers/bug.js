
/*const Bug = require("../models/bug.js");


module.exports.index = async(req, res) => {
    const filter = {};

    if(req.query.status){
        filter.status = req.query.status;
    }

    const bugs = await Bug.find(req.params);
    return res.render("bugs/index", {bugs});
} ;

module.exports.renderNewForm = (req, res) => {
    res.render("bugs/new");
};

module.exports.createBug = async(req, res) => {
    const bug = new Bug(req.body.bug);
    /*bug.author = req.user._id;

    if(req.file){
        bug.image = {
            url: req.file.path,
            filename: req.file.filename
        };
    }
    await bug.save();

    //req.flash("success", "Bug Created Successfully!");
    res.redirect("/bugs");
};

module.exports.showBug = async(req, res) => {
    const {id} = req.params;
    const bug = await Bug.findById(id);
    .populate("author")
    .populate({
    path: "comments",
    populate:{path: "author"}});

    res.render("bugs/show", {bug});
};

module.exports.renderEditForm = async(req, res) => {
    const bug = await Bug.findById(req.params.id);

   // req.flash("success", " Sucessfully Bug Edit");

    res.render("bugs/edit", {bug});
};

module.exports.updateBug = async(req, res) => {
    await Bug.findByIdAndUpdate(req.params.id, req.body.bug);

   // req.flash("success", "Bug Updated Sucessfully!");
    res.redirect(`/bugs/${req.params.id}`);
};

module.exports.deleteBug = async(req, res) => {
    await Bug.findByIdAndDelete(req.params.id);
     
   // req.flash("success", "Bug Deleted");
    res.redirect("/bugs");
};
    
/*module.exports.addComment = async (req, res) => {
    const bug = await Bug.findById(req.params.id);

    const comment = new Comment (req.body.comment);
    comment.author = req.user._id;

    bug.comments.push(comment);

    await bug.save();

    res.redirect(`/bugs/${bug._id}`);
};*/

/*module.exports.assignBug = async(req, res) => {
    const bug = await Bug.findById(req.params.id);

    bug.assignedTo = req.body.userId;
    
    await bug.save();

    res.redirect(`/bugs/${bug._id}`);
};

module.exports.searchBug = async(req, res) => {
    const bug = await Bug.find({
        title: new RegExp(req.query.q,"i")
    });

    res.render("bugs/index.ejs", {bug});
};*/