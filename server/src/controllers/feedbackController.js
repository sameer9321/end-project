import Feedback from "../models/Feedback.js";

// POST /api/feedback (public)
export const submitFeedback = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email, and message are required." });
    }

    const entry = await Feedback.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      message: message.trim(),
    });

    return res.status(201).json({ id: entry._id, message: "Feedback received." });
  } catch (err) {
    return res.status(500).json({ message: "Failed to submit feedback.", error: err.message });
  }
};

// GET /api/feedback (admin)
export const getFeedback = async (_req, res) => {
  try {
    const items = await Feedback.find().sort({ createdAt: -1 });
    return res.json(items);
  } catch (err) {
    return res.status(500).json({ message: "Failed to load feedback.", error: err.message });
  }
};
