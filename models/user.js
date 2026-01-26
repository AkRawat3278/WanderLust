//requires the mongoose
const mongoose=  require("mongoose");
const Schema= mongoose.Schema;
const passportLocalMongoose = require('passport-local-mongoose');

const User= new Schema({
    email: {
        type: String,
        required: true,
        unique: true
    }
});

User.plugin(passportLocalMongoose); //yeh username aur password ke liye schema bana deta hai

//creating the user model
module.exports= mongoose.model("User", User);

