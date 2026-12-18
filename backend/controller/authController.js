
import genToken from "../config/token.js";
import User from "../models/userModel.js";
import bcrypt from 'bcryptjs'

export async function signUp(req, res) {
  try {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password) {
      return res.status(400).send({
        success: false,
        message: "all fields required"
      })
    }

    const existUserName = await User.findOne({ userName })

    if (existUserName) {
      return res.status(400).send({
        success: false,
        message: "user name already exist"
      })
    }

    const existUser = await User.findOne({ email })

    if (existUser) {
      return res.status(400).send({
        success: false,
        message: "user already exist"
      })
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      userName,
      email,
      password: hashPassword
    })

    const token = await genToken(user._id)

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      secure: process.env.NODE_ENV === "production"
    })

    res.status(200).send({
      success: true,
      message: "sign up successfully",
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


export async function signIn(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({
        success: false,
        message: "all fields required"
      })
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).send({
        success: false,
        message: "user not found"
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(400).send({
        success: false,
        message: "Invalid Credentials"
      })
    }

    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      secure: process.env.NODE_ENV === "production"
    })

    res.status(200).send({
      success: true,
      message: "login successfully",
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


export async function logout(req, res) {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      secure: process.env.NODE_ENV === "production"
    })

    res.status(200).send({
      success: true,
      message: "logout successfully"
    })

  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
      error
    })
  }
}
