const Listing= require("../models/listing");
const Review= require("../models/review");

module.exports.addReview= async(req,res)=>{
    let {id}= req.params;
    const listing= await Listing.findById(id);
    const review= new Review(req.body.review);
    review.author= req.user._id;
    listing.reviews.push(review);
    await review.save();
    await listing.save();
    // console.log(review);
    res.redirect(`/listings/${id}`);

};

module.exports.deleteReview= async(req,res)=>{
    let {id, reviewId}= req.params;
    //pull operator use krna hai review id ko listing ke reviews array se
    await Listing.findByIdAndUpdate(id,{$pull: {reviews: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/listings/${id}`);
};



