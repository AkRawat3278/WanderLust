const express= require("express");// requiring the express app
const app= express();
//require ejs-mate
const ejsMate= require("ejs-mate");
app.engine("ejs",ejsMate);  // use ejs-locals for all ejs templates:(iska matlab hai har jes file ke liye ejs-mate use kro)

app.use(express.json()); // for json data
app.use(express.urlencoded({extended:true}));//for form data

//require method override
const methodOverride = require('method-override')
// override with POST having ?_method=DELETE
app.use(methodOverride('_method'))


//require path library
const path= require('path');
//view engine ko set krna hai
app.set("view engine","ejs");
app.set("views",(path.join(__dirname,"views")));
//serving static files
app.use(express.static(path.join(__dirname,"public")));


//import the listing model
const Listing= require("./models/listing.js");
//require the mongoose
const mongoose= require('mongoose');

//connecting to mongodb database
const mongo_url= "mongodb://127.0.0.1:27017/wanderlust";
main()
.then(console.log("connection successfull"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(mongo_url);

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

//home route
app.get("/",(req,res)=>{
    console.log("server is working");
    res.send("working");
})

//index route for showing alllisting 
app.get("/listings", async (req,res)=>{
    const allListing= await Listing.find();
    res.render("listings/index", {allListing});
})

//create -new listing route form
app.get("/listings/new",(req,res)=>{
    res.render("listings/new");
})

//post request for updating data into db for new listing
app.post("/listings",async (req,res)=>{
    // let {title,description,image,price,location,country}= req.body;
    // let {listing}= req.body;  //aise krna better hai 
    const newlisting= new Listing(req.body.listing);
    // const newlisting = new Listing({ title:title,description:description,image: image, price: price, location:location, country:country});
    const addedlisting= await newlisting.save();
    res.redirect("/listings");
      
});

//edit route form
app.get("/listings/:id/edit", async (req,res)=>{
    let  {id}= req.params;
    // console.log(id);
    const listing= await Listing.findById(id);
    res.render("listings/edit",{listing});


})

//put request to update the listing
app.put("/listings/:id/edit", async (req,res)=>{
    let  {id}= req.params;
    // const updatedlisting= new Listing(req.body.listing); //humko new new document nhi bnana hai , isko hi update krna hai 
    
    await Listing.findByIdAndUpdate(id,req.body.listing);
    res.redirect(`/listings/${id}`);

})

//delete listing route 
app.delete("/listings/:id/delete",async(req,res)=>{
    let {id}= req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
})

//show route
app.get("/listings/:id", async(req,res)=>{
    let  {id}= req.params;
    //console.log(id);
    const listing= await Listing.findById(id);
    res.render("listings/show", {listing});

})




//testing route
// app.get("/test",async (req,res)=>{
//     let samplelisting= new Listing(
//         {
//             title:"Rayan the villa",
//             description:"old style natural view villa near beach",
//             price:20000,
//             location:"goa",
//             country:"india",
//         }
//     );
//     await samplelisting.save();
//     console.log("sample data created");
//     res.send("yes done creation");
// })


//start the server
app.listen(3000,()=>{
    console.log("server is running on port 3000");
})