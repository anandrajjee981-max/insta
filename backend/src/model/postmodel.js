const mongoose = require("mongoose")
const postschema = new mongoose.Schema({
    image : {
        type : String ,
        required:true
    } ,
  user:{
    ref : "user",
    type : mongoose.Schema.Types.ObjectId ,
    required : [true,"user name req"]
  },
  caption : {
   type : String ,
  },




})

const postmodel = mongoose.model("post",postschema)
module.exports = postmodel






