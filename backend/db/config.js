const mangoose = require("mongoose");

mangoose.connect("mongodb://localhost:27017/mernstack").then(()=>{
    console.log("MongoDB connected")
}).catch((error)=>{
    console.log(error)
})