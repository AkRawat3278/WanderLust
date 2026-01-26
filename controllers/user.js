const User= require("../models/user.js");

module.exports.postSignUpForm= async (req,res)=>{
  try{
      let {username,email,password}= req.body;
      const newUser= new User({username,email});
      const registeredUser= await User.register(newUser,password);
      req.flash("success","Welcome to Wanderlust");
      res.redirect("/listings");

  }catch(e){
      req.flash("error",e.message);
      res.redirect("/SignUp");
  }
  

};

module.exports.postLoginForm= async (req,res)=>{
    req.flash("success","Welcome back!");
    const redirectUrl= res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

module.exports.logoutUser=  (req,res,next)=>{
    req.logout((err)=>{
        if(err) return next(err);
        req.flash("success","Successfully logged out!");
        res.redirect("/listings");  
    });
};

