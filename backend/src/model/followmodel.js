const mongoose = require("mongoose")

const followschema = new mongoose.Schema({

    follower: {
        type: String,
        required: true
    },

    followes: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ['pending', 'accepted', 'active'],
        default: 'pending'
    }

}, {
    timestamps: true
})

followschema.index(
    { follower: 1, followes: 1 },
    { unique: true }
)

module.exports = mongoose.model("follow", followschema)