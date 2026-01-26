const express = require('express');
//create a router
const router = express.Router();
//users route
router.get("/",(req,res)=>{
    res.send("users route");
});
//get id route
router.get("/:id",(req,res)=>{
    res.send("user id route");
});
//post route
router.post("/",(req,res)=>{
    res.send("creating user post route");
});
//delete route
router.delete("/:id",(req,res)=>{
    res.send("deleting user");
});

module.exports= router;