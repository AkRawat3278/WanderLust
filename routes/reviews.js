const express = require('express');
//create a router
const router = express.Router({mergeParams: true}); //mergeParams is used to access the params of parent router

//require the wrapAsync utility
const wrapAsync= require("../utils/wrapAsync.js");
//require the custom error class
const ExpressError= require("../utils/ExpressError.js");
//require listing schema for validation
const {listingSchema,reviewSchema}= require("../schema.js");
//import the review model
const Review= require("../models/review.js");
//import the listing model
const Listing= require("../models/listing.js");
//require validateReview middleware
const {validateReview,isLoggedIn,isOwner,isReviewOwner}= require("../middlewares.js");
//require review controller
const reviewsController= require("../controllers/review.js");
// //middleware for validating the review data using joi schema
// let validateReview= (req,res,next)=>{
//     const {error}= reviewSchema.validate(req.body);
//     if(error){
//         let errormsg= error.details.map(el=>el.message).join(","); //yeh array of object deta hai , humein sirf message chahiye
//         throw new ExpressError(400,errormsg); //400 is bad request
//     }else{
//         next();
//     }
// };

//creating post route for adding reviews
router.post("/", isLoggedIn,validateReview, wrapAsync(reviewsController.addReview));

//delete route for deleting review
router.delete("/:reviewId",isLoggedIn,isReviewOwner, wrapAsync(reviewsController.deleteReview));


module.exports= router;