const Listing= require("../models/listing.js");

module.exports.index= async (req,res)=>{
    const allListing= await Listing.find();
    res.render("listings/index", {allListing});
};

module.exports.NewListing= async (req,res)=>{
    // let {title,description,image,price,location,country}= req.body;
    // if(!req.body.listing) throw new ExpressError(400,"Invalid listing data"); //400 is bad request
    
    // let {listing}= req.body;  //aise krna better hai 
    const newlisting= new Listing(req.body.listing);
    //add the owner to the listing
    newlisting.owner= req.user._id;
    // const newlisting = new Listing({ title:title,description:description,image: image, price: price, location:location, country:country});
    const addedlisting= await newlisting.save();
    req.flash("success","Successfully created a new listing");
    res.redirect("/listings");
      
};

module.exports.editListingForm= async (req,res)=>{
    let  {id}= req.params;
    // console.log(id);
    const listing= await Listing.findById(id);
    req.flash("success","Successfully updated the listing");
   
    res.render("listings/edit",{listing});


};

module.exports.updateListing= async (req,res)=>{
    let  {id}= req.params;
    //authorization check
    // const listing= await Listing.findById(id);
    // if(!listing.owner.equals(req.user._id)){
    //     req.flash("error","You do not have permission to do that");
    //     return  res.redirect(`/listings/${id}`);
    // }

    // const updatedlisting= new Listing(req.body.listing); //humko new new document nhi bnana hai , isko hi update krna hai 
    if(!req.body.listing) throw new ExpressError(400,"Invalid listing data"); //400 is bad request
    await Listing.findByIdAndUpdate(id,req.body.listing);
    res.redirect(`/listings/${id}`);

};

module.exports.deleteListing= async(req,res)=>{
    let {id}= req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Successfully deleted the listing");
    res.redirect("/listings");
};

module.exports.showListing= async(req,res)=>{
    let  {id}= req.params;
    //console.log(id);
    const listing= await Listing.findById(id).populate({path: "reviews", populate: {path: "author"}}).populate("owner"); //populate krna hai kyuki reviews mein sirf id store hoti hai , humein pura review chahiye
    
     if(!listing){
        req.flash("error","Cannot find that listing");
        return res.redirect("/listings");
    }
    res.render("listings/show", {listing});

};


