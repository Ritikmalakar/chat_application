import uploadOnCloudinary from "../config/cloudinary.js"
import User from "../models/userModel.js"

export async function getAllUser(req, res) {
  try {
    const userId = req.userId
    const user = await User.findById(userId).select("-password")
    if (!user) {
      return res.status(400).send({
        success: false,
        message: "user not found"
      })
    }
    res.status(200).send({
      success: true,
      message: "get user data",
      user
    })
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
      error
    })
  }
}


export async function profileEdit(req, res) {
  try {
    const { name } = req.body
    let image;
    if (req.file) {
      image = await uploadOnCloudinary(req.file.path)
    }
    let user = await User.findByIdAndUpdate(req.userId, {
      name,
      image
    }, { new: true })
    if (!user) {
      return res.status(400).send({
        success: false,
        message: "user not found"
      })
    }
    res.status(200).send({
      success: true,
      message: "save profile",
      user
    })
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
      error
    })
  }
}



export async function getOtherUser(req, res) {
  try {
    const user = await User.find({
      _id: {
        $ne: req.userId
      }
    }).select("-password")
    res.status(200).send({
      success: true,
      message: "get other",
      user
    })
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
      error
    })
  }
}