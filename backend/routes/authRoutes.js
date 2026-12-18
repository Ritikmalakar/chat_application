import express from 'express'
import { logout, signIn, signUp } from '../controller/authController.js';
const router = express.Router();
router.post("/signUp", signUp)
router.post("/signIn", signIn)
router.get("/logout", logout)
export default router;