import Message from "../models/Message.js";
import { getIO } from "../config/socket.js";

// GET /api/messages/:threadId
export const getThreadMessages = async (req, res) => {
  try {
    const messages = await Message.find({ threadId: req.params.threadId })
      .sort({ createdAt: 1 })
      .populate("senderId", "name role companyName");
    return res.json(messages);
  } catch (err) {
    return res.status(500).json({ message: "Failed to load messages.", error: err.message });
  }
};

// POST /api/messages
export const sendMessage = async (req, res) => {
  try {
    const { threadId, text } = req.body;
    if (!threadId || !text?.trim()) {
      return res.status(400).json({ message: "threadId and text are required." });
    }

    const message = await Message.create({
      threadId: threadId.trim(),
      senderId: req.user.id,
      text: text.trim(),
    });

    const populated = await message.populate("senderId", "name role companyName");
    getIO()?.to(`thread:${threadId}`).emit("message:received", populated);

    return res.status(201).json(populated);
  } catch (err) {
    return res.status(500).json({ message: "Failed to send message.", error: err.message });
  }
};
