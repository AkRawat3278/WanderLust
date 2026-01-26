const Listing= require("./models/listing");
const Review= require("./models/review");
const {listingSchema,reviewSchema}= require("./schema.js");
module.exports.isLoggedIn= (req,res,next)=>{
    if(!req.isAuthenticated()){
        //redirecturl to store the url user was trying to access before login
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You must be signed in first!");
        return res.redirect("/Login");
    }
    next();
};

module.exports.storeRedirectUrl= (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl= req.session.redirectUrl;
        delete req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner= async(req,res,next)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id);
    if(!listing.owner.equals(req.user._id)){
        req.flash("error","You do not have permission to do that");
        return  res.redirect(`/listings/${id}`);
    }
    next();
};

module.exports.isReviewOwner= async(req,res,next)=>{
    let {id, reviewId}= req.params;
    const review= await Review.findById(reviewId);
    if(!review || !review.author || !review.author.equals(req.user._id)){
        req.flash("error","You do not have permission to do that");
        return  res.redirect(`/listings/${id}`);
    }
    next();
};

//middleware for validating the listing data using joi schema
module.exports.validatelisting= (req,res,next)=>{
    const {error}= listingSchema.validate(req.body);
    if(error){
        let errormsg= error.details.map(el=>el.message).join(","); //yeh array of object deta hai , humein sirf message chahiye
        throw new ExpressError(400,errormsg); //400 is bad request
    }else{
        next();
    }
};

//middleware for validating the review data using joi schema
module.exports.validateReview= (req,res,next)=>{
    const {error}= reviewSchema.validate(req.body);
    if(error){
        let errormsg= error.details.map(el=>el.message).join(","); //yeh array of object deta hai , humein sirf message chahiye
        throw new ExpressError(400,errormsg); //400 is bad request
    }else{
        next();
    }
};

