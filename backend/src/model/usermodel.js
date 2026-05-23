const mongoose = require("mongoose")
const noteschema = new mongoose.Schema({
username : {
    type : String ,
    unique : [true, "user with this name already exist"] ,
    required : true 
}
,
email : {
  type : String ,
    unique : [true, "user with this name already exist"] ,
    required : true
}
,
password :{
type : String,
required : true ,
select:false

} 
,
profileimage : {
    type : String ,
    default : "https://ik.imagekit.io/o2gu2i4km/Unknown_person.jpg"
}
,
bio : String 



})
const usermodel = mongoose.model("user",noteschema)
module.exports = usermodel 

