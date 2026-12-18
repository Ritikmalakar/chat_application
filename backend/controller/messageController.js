
import uploadOnCloudinary from "../config/cloudinary.js";
import Conversation from "../models/consversationModel.js";
import Message from "../models/messageModels.js";
import { getReceiverSocketId, io } from "../socket/socket.js";

export async function sendMassage(req, res) {
  try {

    const sender = req.userId;
    const { receiver } = req.params;
    const { message } = req.body;

    let image;

    if (req.file) {
      image = await uploadOnCloudinary(req.file.path);
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] }
    });

    const newMessage = await Message.create({
      sender,
      receiver,
      message,
      image
    });

    if (!conversation) {

      conversation = await Conversation.create({
        participants: [sender, receiver],
        messages: [newMessage._id]
      });

    } else {

      conversation.messages.push(newMessage._id);
      await conversation.save();

    }
    const receiverSocketId = getReceiverSocketId(receiver)
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage)
    }
    return res.status(200).send({
      success: true,
      message: "Message sent successfully",
      newMessage
    });

  } catch (error) {

    console.log("Send Message Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
}


export async function getMessage(req, res) {
  try {

    const sender = req.userId;
    const { receiver } = req.params;

    const conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] }
    }).populate("messages");

    if (!conversation) {
      return res.status(200).json([]);
    }

    return res.status(200).json(conversation.messages);

  } catch (error) {

    console.log("Get Message Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
}
