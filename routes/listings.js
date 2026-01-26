const express= require("express");
const router= express.Router();

//require the wrapAsync utility
const wrapAsync= require("../utils/wrapAsync.js");
//require the custom error class
const ExpressError= require("../utils/ExpressError.js");
//require listing schema for validation
const {listingSchema,reviewSchema}= require("../schema.js");
// require the isLoggedIn middleware
const {isLoggedIn, isOwner,validatelisting}= require("../middlewares.js");

//import the listing model
const Listing= require("../models/listing.js");
// require listings controller
const listingsController= require("../controllers/listing.js");

// //middleware for validating the listing data using joi schema
// let validatelisting= (req,res,next)=>{
//     const {error}= listingSchema.validate(req.body);
//     if(error){
//         let errormsg= error.details.map(el=>el.message).join(","); //yeh array of object deta hai , humein sirf message chahiye
//         throw new ExpressError(400,errormsg); //400 is bad request
//     }else{
//         next();
//     }
// };

//Using Router.route() to chain the routes
router.route("/")
.get(wrapAsync(listingsController.index))
.post(validatelisting, wrapAsync(listingsController.NewListing));

// //index route for showing all listing 
// router.get("/", wrapAsync(listingsController.index));


//create -new listing route form
router.get("/new", isLoggedIn,(req,res)=>{
    
    res.render("listings/new");
})

// //post request for updating data into db for new listing
// router.post("/",validatelisting, wrapAsync(listingsController.NewListing));

router.route("/:id/edit")
.get(isLoggedIn,isOwner, wrapAsync(listingsController.editListingForm))
.put(isLoggedIn,isOwner,wrapAsync( listingsController.updateListing));

// //edit route form
// router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingsController.editListingForm));

// //put request to update the listing
// router.put("/:id/edit",isLoggedIn,isOwner,wrapAsync( listingsController.updateListing));

//delete listing route 
router.delete("/:id/delete",isLoggedIn,isOwner, wrapAsync(listingsController.deleteListing));

//show route
router.get("/:id", wrapAsync(listingsController.showListing));

module.exports= router;