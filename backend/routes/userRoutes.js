import express from 'express'
import isAuth from '../middleware/isAuth.js'
import { getAllUser, getOtherUser, profileEdit } from '../controller/userController.js'
import { upload } from '../middleware/multer.js'

const router = express.Router()
router.get("/getAllUser", isAuth, getAllUser)
router.post("/editProfile", isAuth, upload.single('image'), profileEdit)
router.get("/getOthers", isAuth, getOtherUser)
export default router