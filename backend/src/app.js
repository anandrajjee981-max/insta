const express = require("express")
const app = express()
app.use(express.json())
const cookieparser = require("cookie-parser")
const cors = require("cors")
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(cookieparser())
const authrouter = require('../src/routes/auth.routes')
const postrouter = require('../src/routes/post.routes')
const followrouter = require('../src/routes/follow.routes')
app.use("/api/post",postrouter)
app.use("/api/auth",authrouter)
app.use("/api/login",followrouter)
module.exports = app  