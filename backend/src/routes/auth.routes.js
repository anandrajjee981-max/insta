const express = require("express")
const authrouter = express.Router()
const authcontroller = require("../controller/auth.controller")
const notificationcontrol = require('../controller/notification.controller')

const middleware = require('../middleware/auth.middleware')
authrouter.post("/register",authcontroller.registercontrol)
authrouter.post("/login",authcontroller.logincontrol)
authrouter.post("/notification",middleware,notificationcontrol.notification)
authrouter.patch("/accept/:id",middleware,notificationcontrol.accept)
authrouter.get("/get",middleware,authcontroller.getme)

module.exports = authrouter  