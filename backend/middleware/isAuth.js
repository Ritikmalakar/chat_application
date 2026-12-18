import jwt from 'jsonwebtoken'

const isAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies
    if (!token) {
      return res.status(400).send({
        success: false,
        message: "token not found"
      })
    }
    const decode = await jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decode.userId
    next()
  } catch (error) {
    res.status(500).send({
      success: false,
      message: error.message,
      error
    })
  }
}
export default isAuth;