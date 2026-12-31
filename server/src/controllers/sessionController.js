import Session from "../models/Session.js";
import { getIO } from "../config/socket.js";

// GET /api/sessions
export const getSessions = async (req, res) => {
  try {
    const filter = {};
    if (req.query.expoId) filter.expoId = req.query.expoId;
    const sessions = await Session.find(filter).sort({ createdAt: -1 });
    return res.json(sessions);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch sessions.", error: err.message });
  }
};

// POST /api/sessions (admin)
export const createSession = async (req, res) => {
  try {
    const { expoId, topic, speaker, location, timeSlot } = req.body;
    if (!topic || !speaker || !location || !timeSlot) {
      return res.status(400).json({
        message: "Topic, speaker, location, and timeSlot are required.",
      });
    }

    const session = await Session.create({
      expoId: expoId || undefined,
      topic: topic.trim(),
      speaker: speaker.trim(),
      location: location.trim(),
      timeSlot: timeSlot.trim(),
    });

    getIO()?.emit("schedule:updated", { action: "created", session });
    return res.status(201).json(session);
  } catch (err) {
    return res.status(500).json({ message: "Failed to create session.", error: err.message });
  }
};

// DELETE /api/sessions/:id (admin)
export const deleteSession = async (req, res) => {
  try {
    const deleted = await Session.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Session not found." });

    getIO()?.emit("schedule:updated", { action: "deleted", sessionId: req.params.id });
    return res.json({ message: "Session deleted." });
  } catch (err) {
    return res.status(500).json({ message: "Failed to delete session.", error: err.message });
  }
};

// POST /api/sessions/:id/toggle-register (authenticated attendee)
export const toggleSessionRegistration = async (req, res) => {
  try {
    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ message: "Session not found." });

    const userId = req.user.id;
    const exists = session.registeredUsers.some((id) => String(id) === userId);

    if (exists) {
      session.registeredUsers = session.registeredUsers.filter((id) => String(id) !== userId);
    } else {
      session.registeredUsers.push(userId);
    }

    await session.save();
    return res.json({
      sessionId: session._id,
      registered: !exists,
      count: session.registeredUsers.length,
    });
  } catch (err) {
    return res.status(500).json({ message: "Failed to update registration.", error: err.message });
  }
};
