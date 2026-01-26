const  mongoose= require("mongoose"); // require mongoose
const   initData= require("../init/data.js"); // import data
const Listing= require("../models/listing.js"); // require listing model 

//connecting to database

const mongo_url= "mongodb://127.0.0.1:27017/wanderlust";

main()
.then(console.log("connection successfull"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(mongo_url);

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}


//async function for initializing data to the database

const initdbs= async ()=>{
    await Listing.deleteMany({});
    initData.data= initData.data.map((obj)=>({...obj,owner: "693699a6025bdc8e1a8278c4",})); // har object me owner key add krdi jisme user id hai
    await Listing.insertMany(initData.data);//initData object me  key data ki value chahiye isliye
    console.log("initialization sucessfull");

}

initdbs();