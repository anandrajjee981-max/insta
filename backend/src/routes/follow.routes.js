const express  = require("express")
const followrouter = express.Router()
const authmiddleware = require('../middleware/auth.middleware')
const followcontroller = require('../controller/follow.controller')
followrouter.post("/follow/:name",authmiddleware ,followcontroller.follow)
followrouter.post("/unfollow/:name",authmiddleware , followcontroller.unfollow)



module.exports = followrouter
