
import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'
import dotenv from 'dotenv'

dotenv.config()

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET
})

const uploadOnCloudinary = async (file) => {
  try {
    if (!file) {
      throw new Error("File path is missing")
    }

    const result = await cloudinary.uploader.upload(file)

    return result.secure_url

  } catch (error) {
    console.log("Cloudinary Upload Error:", error.message)
    throw error

  } finally {
    // Temporary file delete
    if (file && fs.existsSync(file)) {
      fs.unlinkSync(file)
    }
  }
}

export default uploadOnCloudinary
