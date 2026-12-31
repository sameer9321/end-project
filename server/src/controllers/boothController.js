import Booth from "../models/Booth.js";
import { getIO } from "../config/socket.js";

// GET /api/booths/:expoId
export const getBoothsByExpo = async (req, res) => {
  try {
    const booths = await Booth.find({ expoId: req.params.expoId }).sort({ code: 1 });
    return res.json(booths);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch booths.", error: err.message });
  }
};

// PATCH /api/booths/:id/reserve (exhibitor or admin)
export const reserveBooth = async (req, res) => {
  try {
    const booth = await Booth.findById(req.params.id);
    if (!booth) return res.status(404).json({ message: "Booth not found." });

    const isAdmin = req.user.role === "admin";
    if (booth.status === "reserved" && !isAdmin && String(booth.exhibitorId) !== req.user.id) {
      return res.status(409).json({ message: "Booth is already reserved." });
    }

    if (!isAdmin) {
      await Booth.updateMany(
        { expoId: booth.expoId, exhibitorId: req.user.id, _id: { $ne: booth._id } },
        { $set: { status: "available", exhibitorId: null } }
      );
    }

    booth.status = "reserved";
    booth.exhibitorId = req.body.exhibitorId || req.user.id;
    await booth.save();

    const io = getIO();
    io?.to("expo-floor").emit("booth:updated", booth);

    return res.json(booth);
  } catch (err) {
    return res.status(500).json({ message: "Failed to reserve booth.", error: err.message });
  }
};
