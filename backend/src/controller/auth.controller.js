const usermodel = require('../model/usermodel')
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const registercontrol = async(req,res)=>{
const {username , password , email , bio , profileimage} = req.body
const isuser = await usermodel.findOne({
  $or: [
    { username }, // <-- Yahan comma lagana zaroor hai
    { email }
  ]
})
if (isuser) {
    return res.status(400).json({
        message: isuser.username === username ? "username already exist" : "email already exist"
    });
} 
const hash = await bcrypt.hash(password , 10)
const user = await usermodel.create({
    username , email , password:hash , bio, profileimage
})



const token = jwt.sign({
    id : username._id 
},
 process.env.JWT_secret , {expiresIn : "1d"}

)
res.cookie("token",token)
res.status(201).json({
    message : "user profile created",
    user : {
        email : user.email,
        name : user.name , 
        bio : user.bio ,
        profileimage : user.profileimage
    }
})

}
const logincontrol = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // 1. Fixed $or syntax: It must be an object { $or: [...] }
        const user = await usermodel.findOne({
            $or: [
                { username: username },
                { email: email }
            ]
        }).select("+password")

        // 2. Check if user exists (using 'user', not 'isuser')
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // 3. Verify password (ensure bcrypt is imported)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ // 401 is more appropriate for wrong password
                message: "Invalid credentials" 
            });
        }

        // 4. Generate JWT
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET, // Ensure this matches your .env naming
            { expiresIn: "1d" }
        );

        // 5. Send Cookie and Response
        res.cookie("token", token);

        return res.status(200).json({
            message: "Login successful",
            user: {
                id :user._id ,
                email: user.email,
                username: user.username, 
                bio: user.bio,
                profileimage: user.profileimage
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
async function getme(req, res) {
    try {
        const userid = req.user.id;

        const user = await usermodel.findById(userid);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "userdetails",
            user :{
                username : user.username,
                email : user.email
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}
module.exports = {
    registercontrol ,logincontrol , getme
}