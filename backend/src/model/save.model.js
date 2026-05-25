const mongoose = require("mongoose")
const saveschema = new mongoose.Schema({
username :{
 ref : "user",
    type : mongoose.Schema.Types.ObjectId ,
    required : [true,"user name req"] 
},
postsave :{
    type : mongoose.Schema.Types.ObjectId,
    ref: "post",
    required : [true , "post req"]
},
postsaver:{
    type : String 
}



})
saveschema.index(
{username : 1 , postsave :1 } ,
{unique : true}
)
const savemodel = mongoose.model("save",saveschema)
module.exports = savemodel




