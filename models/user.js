const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;


const userSchema = new mongoose.Schema({

    username:String,

    email:{
        type:String,
        required:true,
        unique:true,
    },

    role:{
        type:String,
        enum:["Tester", "Developer", "Admin"],
        default:"Tester"
    }
});



userSchema.plugin(passportLocalMongoose); 
// username + password hashing auto handle karega

module.exports = mongoose.model("User", userSchema);