let followmodel = require('../model/followmodel')
async function notification(req,res){
let userid = req.user.id 
let list = await followmodel.find({followes : userid})
res.status(200).json({
    message : "list of follow user",
    list
})

}
async function accept(req, res) {
    try {
        const userid = req.user.id;
        const followerid = req.params.id;

        // Find the EXACT document where follower matches AND followes matches, then update it
        const updatedList = await followmodel.findOneAndUpdate(
            {
                follower: followerid,
                followes: userid // Implicit AND logic (both must match)
            },
            { 
                $set: { status: "active" } 
            },
            { 
                new: true // Returns the updated document instead of the old one
            }
        );

        // If no matching request was found, prevent a crash and return a 404
        if (!updatedList) {
            return res.status(404).json({
                message: "Follow request not found."
            });
        }

        return res.status(200).json({
            message: "Accepted successfully",
            data: updatedList
        });

    } catch (error) {
        console.error("Error accepting follow request:", error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
}


module.exports = {
    notification ,
    accept
}