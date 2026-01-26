const express= require("express");
const router= express.Router();
//require the User model
const User= require("../models/user.js");

//require the wrapAsync utility
const wrapAsync= require("../utils/wrapAsync.js");
//require the custom error class
const ExpressError= require("../utils/ExpressError.js");
//require the passport module
const passport= require("passport");
// require the isLoggedIn middleware
const {isLoggedIn,storeRedirectUrl}= require("../middlewares.js");
//require user controller
const usersController= require("../controllers/user.js");


//signup route
router.get("/SignUp",(req,res)=>{
    res.render("users/signup.ejs");
});

//post route for signup form
router.post("/SignUp",wrapAsync(usersController.postSignUpForm));

//login route
router.get("/Login",(req,res)=>{
    res.render("users/login.ejs");
});

//post route for login form
router.post("/LoginUp",storeRedirectUrl,passport.authenticate("local",{failureFlash:true,failureRedirect:"/Login"}), usersController.postLoginForm);


//logout route
router.get("/Logout",usersController.logoutUser);


module.exports= router;