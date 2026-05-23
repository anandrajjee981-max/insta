const mongoose = require("mongoose")

const likeschema = new mongoose.Schema({

    likegiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "post",
        required: true
    }

}, {
    timestamps: true
})

likeschema.index(
   { likegiver: 1, post: 1 },
   { unique: true }
)

module.exports = mongoose.model("like", likeschema)