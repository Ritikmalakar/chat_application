import express from 'express'
import dotenv from 'dotenv'
import { connectDb } from './config/db.js'
dotenv.config()
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import messageRoutes from './routes/messageRoutes.js'
import { app, server } from './socket/socket.js'

app.use(express.json());
app.use(cors({
  origin: "https://chat-application-2-ad1u.onrender.com",
  credentials: true
}))
app.use(cookieParser());
app.use("/api/auth", authRoutes)
app.use("/api/user", userRoutes);
app.use("/api/message", messageRoutes)
async function startServer() {
  try {
    await connectDb();
    server.listen(process.env.PORT, () => {
      console.log("server started")
    })
  } catch (error) {
    console.log(error)
  }
}
startServer();

