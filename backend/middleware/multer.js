
import multer from 'multer'
import path from 'path'
import fs from 'fs'

const uploadDir = path.resolve('public')

// Create public folder if it does not exist
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({

  destination: (req, file, cb) => {
    cb(null, uploadDir)
  },

  filename: (req, file, cb) => {
    const uniqueName = Date.now() + path.extname(file.originalname)
    cb(null, uniqueName)
  }

})

export const upload = multer({
  storage
})
