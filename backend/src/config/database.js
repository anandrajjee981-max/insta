const mongoose = require("mongoose")
const likemodel = require('../model/likes.model')
 async function connectdb(){
    mongoose.connect(process.env.MONGO_URI)
  
    .then(()=>{
        console.log("db connect")
        
    })
}

module.exports = connectdb