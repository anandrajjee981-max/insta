const mongoose = require("mongoose")
const followmodel = require('../model/followmodel')
const usermodel = require('../model/usermodel')

async function follow(req, res) {

    const followerid = req.user.id
    const followesid = req.params.name

    const isexist = await usermodel.findOne({
        _id  : followesid
    })

    if (!isexist) {
        return res.status(404).json({
            message: "this person not exist"
        })
    }

    if (followerid === followesid) {
        return res.status(400).json({
            message: "you cant follow yourself"
        })
    }

    const ischeck = await followmodel.findOne({
        follower: followerid,
        followes: followesid
    })

    if (ischeck) {
        return res.status(400).json({
            message: "you already follow this person"
        })
    }

    await followmodel.create({
        follower: followerid,
        followes: followesid
    })

    res.status(200).json({
        message: "follow successfully"
    })
}

async function unfollow(req, res) {

    const followerid = req.user.id
    const followesid = req.params.name

    const isexist = await usermodel.findOne({
    _id  : followesid
    })

    if (!isexist) {
        return res.status(404).json({
            message: "this person not exist"
        })
    }

    if (followerid === followesid) {
        return res.status(400).json({
            message: "you cant unfollow yourself"
        })
    }

    const ischeck = await followmodel.findOne({
        follower: followerid,
        followes: followesid
    })

    if (!ischeck) {
        return res.status(400).json({
            message: "you do not follow this person"
        })
    }

    await followmodel.findOneAndDelete({
        follower: followerid,
        followes: followesid
    })

    res.status(200).json({
        message: "unfollow successfully"
    })
}

module.exports = {
    follow,
    unfollow
}