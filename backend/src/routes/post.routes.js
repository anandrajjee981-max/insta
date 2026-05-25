const express = require("express")
const postrouter = express.Router()
const postcontroller = require('../controller/post.controller')
const multer = require("multer")
const identifyuser = require('../middleware/auth.middleware')

// CHANGE THIS
const storage = multer.memoryStorage()
const upload = multer({ storage })

postrouter.post("/", upload.single('image'), identifyuser,postcontroller.postit)
postrouter.get("/detail",identifyuser,postcontroller.getallpost)
postrouter.get("/allfeed",identifyuser , postcontroller.getfeed)
postrouter.post("/likes/:id", identifyuser, postcontroller.likes)
postrouter.delete("/unlike/:id",identifyuser , postcontroller.unlike)
postrouter.post("/save/:id",identifyuser , postcontroller.savepost)
postrouter.get("/mysave",identifyuser , postcontroller.allsavedpost)
postrouter.delete("/save-trash/:id", identifyuser , postcontroller.deletesave)
module.exports = postrouter