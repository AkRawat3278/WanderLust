const express=require('express');
const app= express();
//requiring the user routes
const users= require('./routes/users.js');
//requiring the posts routes
const posts= require('./routes/posts.js');

//require session
const session= require('express-session');
//require flash
const flash= require('connect-flash');

//require path library
const path= require('path');
//view engine ko set krna hai
app.set("view engine","ejs");
app.set("views",(path.join(__dirname,"views")));
//serving static files
app.use(express.static(path.join(__dirname,"public")));


const sessionOptions={
    secret:"thisismysecret",
    resave:false,
    saveUninitialized:false
};
app.use(session(sessionOptions));
app.use(flash());
//middleware for flash messages
app.use((req,res,next)=>{
    res.locals.successMsg= req.flash("success");
    res.locals.errorMsg= req.flash("error");
    next();
})
//or we can directly write like this
// app.use(session({secret:"thisismysecret"}));

// app.get("/reqcnt",(req,res)=>{
//     if(req.session.count){
//         req.session.count+=1;
//     }else{
//         req.session.count=1;
//     }
//     res.send(`you have visited this site ${req.session.count} times`);
// });

//get route for setting name in session
app.get("/register",(req,res)=>{
    let {name="Anonymous"}= req.query;
    req.session.name=name;
    
    if(name==="Anonymous"){
        req.flash("error","user not Registered");
    }else{
        req.flash("success","Registered successfully");
    }
    res.redirect("/hello");
});

//hello route for getting name from session
app.get("/hello",(req,res)=>{
    
    res.render("page.ejs",{name: req.session.name});
});

//test route for session
app.get("/testsession",(req,res)=>{
    res.send("test successful");
});

// //require cookie-parser
// const cookieParser= require('cookie-parser');
// app.use(cookieParser("thisismysecret"));


// // root route
// app.get("/",(req,res)=>{
//     res.send("hii i am root route");
// });

// // app.use("/",users); //instead of writing /users in every route in users.js file we can write it here once
// app.use("/users",users); //if we write /users here then in users.js file we have to write / for root route

// //similarly for posts
// app.use("/posts",posts);

// //cookies sending
// app.get("/setcookie",(req,res)=>{
//     res.cookie("isLoggedIn",true,{signed:true});
//     res.cookie("name","Ritik",{signed:true});
//     res.send("cookie has been set");
// });


// app.get("/getcookie",(req,res)=>{
   
//     console.log(req.signedCookies);
//     let {name="Guest"}= req.signedCookies;
//     res.send(`Welcome back ${name}`);
// });


//listening to the server

app.listen(3000,()=>{
    console.log("listening on port 3000");  
});
