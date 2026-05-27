const mongoose = require("mongoose");


const bugSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type:String,
        required: true
    },

    priority:{
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Low"
    } ,
    serverity: {
        type: String,
        enum: ["Minor", "Major", "Critical"],
        default: "Minor"

    }, 
    status: {
        type: String, 
        enum: ["Open", "In Progress", "Closed"],
        default: "Open"
    },

    createdAt:{
        type: Date,
        default: Date.now
    },

    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: "Not Assigned"
    },

    /*image: {
        url: String,
        filename: String
    },

    comments: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Comment",
        }
    ]*/
},
 {
    timestamps: true
 }
);

/*bugSchema.post("findOneAndDelete", 
    async(bug) => {
        if(bug){
            await mongoose.model("Comment").deleteMany({
                _id: {$in: bug.comments}
            });
        }
    }
);*/

bugSchema.index({
    status:1
});

bugSchema.index({
    priority:1
});

module.exports = mongoose.model("Bug", bugSchema);