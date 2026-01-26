const express = require('express');
//create a router
const router = express.Router();

//posts route

router.get("/",(req,res)=>{
    res.send("posts route");
});
//get id route
router.get("/:id",(req,res)=>{
    res.send("user id route");
});
//post route
router.post("/posts",(req,res)=>{
    res.send("creating user post route");
});
//delete route
router.delete("/posts/:id",(req,res)=>{
    res.send("deleting user");
});


module.exports= router;