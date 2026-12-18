import express from 'express'
import { getMessage, sendMassage } from '../controller/messageController.js'
import isAuth from '../middleware/isAuth.js'
import { upload } from '../middleware/multer.js'
const router = express.Router()
router.post("/sendMessage/:receiver", isAuth, upload.single('image'), sendMassage)
router.get("/getMessage/:receiver", isAuth, getMessage)
export default router