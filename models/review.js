//requires the mongoose
const mongoose=  require("mongoose");

const Schema= mongoose.Schema;

//review schema
const reviewSchema= new Schema({
    comment: String,
    rating: {
        type:Number,
        min:1,
        max:5
    },
    createdAt: {type: Date, default: Date.now()},
    author:{
        type: Schema.Types.ObjectId,
        ref: "User"
    }
});

//creating the review model
const Review= mongoose.model("Review", reviewSchema);

//export the model
module.exports= Review;