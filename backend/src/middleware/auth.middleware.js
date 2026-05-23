const jwt = require("jsonwebtoken")
async function identifyuser(req,res,next) {
    
      const token = req.cookies.token
      if(!token){
        res.status(404).json({
          message : "token expire"
        })
      }
      let decoded = null
    try {
      decoded = jwt.verify(token, process.env.JWT_secret)
    
    }
    catch(err){
      message : "unauthorise acess"
    
    }
    req.user = decoded 
    next()
}

module.exports = identifyuser