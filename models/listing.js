//requires the mongoose
const mongoose=  require("mongoose");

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
    country: String

});


//creating the listing Model
const Listing= mongoose.model("Listing", listingSchema);

//export the model
module.exports= Listing;