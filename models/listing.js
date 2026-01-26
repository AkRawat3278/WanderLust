//requires the mongoose
const mongoose=  require("mongoose");
//requires the review model
const Review= require("./review.js");
//destructuring the schema from mongoose
const Schema= mongoose.Schema;

//creating a listing scema;

const listingSchema= new Schema({
    title:{
        type:String,
        required: true
    },
    description: String,
    image:{
        type: String,
        default: "https://unsplash.com/photos/silhouette-of-person-standing-on-rock-surrounded-by-body-of-water-odxB5oIG_iA",
        set: (v)=> v===""?"https://unsplash.com/photos/silhouette-of-person-standing-on-rock-surrounded-by-body-of-water-odxB5oIG_iA"
        : v,

    },
    price:Number,
    location: String,
    country: String,
    reviews:[
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    owner:{
        type: Schema.Types.ObjectId,
        ref: "User"
    }

});

//post middleware to delete all reviews associated with a listing when the listing is deleted
listingSchema.post("findOneAndDelete", async function(listing){
    if(listing){
        await Review.deleteMany({
            _id:{
                $in: listing.reviews
            }
        });

    }
    
});
//creating the listing Model
const Listing= mongoose.model("Listing", listingSchema);

//export the model
module.exports= Listing;