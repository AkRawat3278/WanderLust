const express= require("express");// requiring the express app
const app= express();
//require ejs-mate
const ejsMate= require("ejs-mate");
app.engine("ejs",ejsMate);  // use ejs-locals for all ejs templates:(iska matlab hai har jes file ke liye ejs-mate use kro)

app.use(express.json()); // for json data
app.use(express.urlencoded({extended:true}));//for form data
//require session
const session= require('express-session');
const flash= require('connect-flash');
//require passport for authentication
const passport= require('passport');
const LocalStrategy= require('passport-local');
const User= require('./models/user.js');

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


//require the wrapAsync utility
const wrapAsync= require("./utils/wrapAsync.js");
//require the custom error class
const ExpressError= require("./utils/ExpressError.js");
//require listing schema for validation
const {listingSchema,reviewSchema}= require("./schema.js");
//require review schema for validation
// const {reviewSchema}= require("./schema.js");

//import the review model
const Review= require("./models/review.js");
//import the listing model
const Listing= require("./models/listing.js");
//requiring the routes
const listingsRouter= require("./routes/listings.js");
const reviewsRouter= require("./routes/reviews.js");
const usersRouter= require("./routes/users.js");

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
//session configuration
const sessionOptions={
    secret:"thisismysecret",
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires: Date.now()+ 1000*60*60*24*7, //7 days
        maxAge: 1000*60*60*24*7, //7 days
        httpOnly:true //client side script se access na ho
    }
};
//home route
app.get("/",(req,res)=>{
    console.log("server is working");
    res.send("working");
})
//session and flash middleware
app.use(session(sessionOptions));
app.use(flash()); //use flash after session
//passport middleware
app.use(passport.initialize()); //initializing passport
app.use(passport.session()); //use passport to manage session
//configure passport to use local strategy
passport.use(new LocalStrategy(User.authenticate())); //yeh authenticate method passport local mongoose provide krta hai
passport.serializeUser(User.serializeUser()); //yeh user ko session me store krne ke liye hai
passport.deserializeUser(User.deserializeUser()); //yeh session se user ko nikalne ke liye hai


//flash middleware
app.use((req,res,next)=>{
    res.locals.success= req.flash("success");
    res.locals.error= req.flash("error");
    res.locals.currentUser= req.user; //passport ye req.user me current logged in user ko store krta hai
    next();
});

//Demo user route for creating a user
app.get("/DemoUser", async(req,res)=>{
    const fakeUser= new User({username:"DemoUser", email:"student@gmail.com"});
    if(await User.findOne({username:"DemoUser"})){
        return res.send("user already exists");
    }
    const RegisteredUser= await User.register(fakeUser,"student");
    res.send(RegisteredUser);
});

app.use("/listings",listingsRouter); //using the listings routes
app.use("/listings/:id/reviews",reviewsRouter); //using the reviews routes
app.use("/",usersRouter); //using the users routes

//creating 404 error handling middleware for all other routes
app.all("*",(req,res,next)=>{
   
    next(new ExpressError(404,"page not found"));
});
//creating error handling middleware
app.use((err,req,res,next)=>{
    const {statusCode=500, message="something went wrong"}= err;
    res.status(statusCode).render("listings/error",{err});

});

//start the server
app.listen(3000,()=>{
    console.log("server is running on port 3000");
})