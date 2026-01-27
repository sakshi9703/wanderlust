const mongoose = require("mongoose");
const listing = require("../models/listing.js");
const initData = require("./data.js");

main()
.then((res)=>{
    console.log("successfully connected to database");
})
.catch((err)=>{
    console.log("some error in db");
})

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

const initDB = async()=>{
    await listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({...obj, owner: '6910de447c203bd6494e7205'}));
    await listing.insertMany(initData.data);
    console.log("data was initialised");
}

initDB();