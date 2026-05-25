const postmodel = require('../model/postmodel')
const usermodel = require('../model/usermodel')
const likesmodel = require('../model/likes.model')
const savemodel = require('../model/save.model')
const jwt = require("jsonwebtoken")

const multer = require("multer")

// CHANGE THIS
const storage = multer.memoryStorage()
const upload = multer({ storage })

const ImageKit = require("@imagekit/nodejs")
const { toFile } = require("@imagekit/nodejs")


const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
})

const postit = async (req, res) => {
const userid = req.user.id
  try {

    console.log(req.body)

    // ADD THIS
    if (!req.file) {
      return res.status(400).json({  
        message: "No file uploaded"
      })
    }

    const file = await client.files.upload({

      // CHANGE THIS
      file: await toFile(
        req.file.buffer,
      'file'
      ),

      // CHANGE THIS
      fileName: Date.now() + "-" + req.file.originalname,
      folder :"post-content"
    })
console.log(req.file)
   const post = await postmodel.create({
caption : req.body.caption,
user : userid ,
image : file.url


   })

    // ADD THIS
    res.status(200).json({
      message : "post sucess",
      post
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      success: false,
      message: "Upload failed"
    })
  }
}  


const getallpost = async (req, res) => {

  // Grab the user ID straight from the verified token
 const userId = req.user.id

  if (!userId) {
    return res.status(400).json({
      message: "Invalid token payload: User ID missing"
    });
  }

  try {
    // Find all posts where the "user" field matches our logged-in userId
    const posts = await postmodel.find({ user: userId });

    // Send the retrieved posts array directly back to Postman!
    return res.status(200).json({ 
      message: "your all posts",
      posts // Sending the array we just queried
    });
  } catch (error) {
    return res.status(500).json({ // 500 is the correct code for server/query errors
      message: "Server error retrieving posts",
      error: error.message
    });
  }
};
async function getfeed(req, res) {

    const user = req.user.id

    const posts = await postmodel.find()
        .sort({ _id: -1 })
        .populate("user")
        .lean();

    const finalposts = await Promise.all(

        posts.map(async (post) => {

            const isliked = await likesmodel.findOne({
                likegiver: user,
                post: post._id
            });

            const issaved = await savemodel.findOne({
                username: user,
                postsave: post._id
            });

            return {
                ...post,
                isliked: Boolean(isliked),
                issaved: Boolean(issaved)
            };
        })

    );

    res.status(200).json({
        posts: finalposts
    });
}
async function likes(req, res) {

    const likegiver = req.user.id
    const postid = req.params.id

    const checkpost = await postmodel.findById(postid)

    if (!checkpost) {
        return res.status(404).json({
            message: "post not exist"
        })
    }

    const check2 = await likesmodel.findOne({
        likegiver: likegiver,
        post: postid
    })

    if (check2) {
        return res.status(400).json({
            message: "already liked this post"
        })
    }

    const like = await likesmodel.create({
        likegiver,
        post: postid
    })

    res.status(200).json({
        message: "post liked successfully",
        like
    })
}
async function unlike(req, res) {
  let user = req.user.id
  let post = req.params.id

  // 1. Find if the like document actually exists
  let check = await likesmodel.findOne({
    likegiver: user,
    post: post
  })

  if (!check) {
    return res.status(404).json({
      message: "You haven't liked this post"
    })
  }

  // 2. Use the ID of the 'check' document we just found to delete it
  await likesmodel.findByIdAndDelete(check._id)

  res.status(200).json({
    message: "Unliked successfully"
  })
}
async function savepost(req, res) {
  try {

    const username = req.user.id
    const postId = req.params.id 

    const checkPost = await postmodel.findById(postId)

    if (!checkPost) {
      return res.status(404).json({
        message: "No such post exists"
      })
    }

    const alreadySaved = await savemodel.findOne({
      username: username,
      postsave: postId
    })

    if (alreadySaved) {
      return res.status(409).json({
        message: "Post already saved"
      })
    }

    const save = await savemodel.create({
      username,
      postsave: postId
    })

    res.status(200).json({
      message: "Saved successfully",
      save
    })

  } catch (error) {

    res.status(500).json({
      message: "Internal server error",
      error: error.message
    })

  }
}
async function allsavedpost(req, res) {
  try {
    let user = req.user.id;
    
    // Change .populate("posts") to .populate("postsave")
    let save = await savemodel.find({ username: user }).populate({
        path: 'postsave',
        populate: {
          path: 'user',
          select: 'username email profileimage' 
        }
      })

    if (!save || save.length === 0) {
      return res.status(404).json({
        message: "no saved post found"
      });
    }

    res.status(200).json({
      message: "your saved post",
      save
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
}
async function deletesave(req, res) {
  try {
    const user = req.user.id;
    const postsave = req.params.id;

    // 1. Find the specific save document that belongs to BOTH this user AND this post
    const check = await savemodel.findOne({
      username: user,    // Must match the logged-in user
      postsave: postsave // Must match the targeted post ID
    });

    if (!check) {
      return res.status(404).json({
        message: "No such saved post found for this user"
      });
    }

    // 2. Delete using the actual document's _id found from the check above
    await savemodel.findByIdAndDelete(check._id); 

    return res.status(200).json({
      message: "Deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }
}


module.exports = {
  postit,
  upload ,
  getallpost,
  getfeed ,
  likes ,
  unlike , 
  savepost ,
  allsavedpost ,
  deletesave
}