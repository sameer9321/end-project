import Expo from "../models/Expo.js";
import Booth from "../models/Booth.js";

// GET /api/expos
export const getExpos = async (_req, res) => {
  try {
    const expos = await Expo.find().sort({ createdAt: -1 });
    return res.json(expos);
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch expos.", error: err.message });
  }
};

// POST /api/expos (admin)
export const createExpo = async (req, res) => {
  try {
    const { title, theme, date, location, totalBooths, description } = req.body;
    if (!title || !theme || !date || !location || !totalBooths) {
      return res.status(400).json({ message: "All required expo fields must be provided." });
    }

    const expo = await Expo.create({
      title: title.trim(),
      theme: theme.trim(),
      date,
      location: location.trim(),
      totalBooths: Number(totalBooths),
      description: description?.trim() || "",
      createdBy: req.user?.id,
    });

    const count = Math.min(Number(totalBooths), 200);
    const booths = Array.from({ length: count }, (_, idx) => ({
      expoId: expo._id,
      code: `A-${101 + idx}`,
      zone: idx < count / 2 ? "Hall A" : "Hall B",
      size: "3x3m",
      status: "available",
    }));
    if (booths.length > 0) {
      await Booth.insertMany(booths);
    }

    return res.status(201).json(expo);
  } catch (err) {
    return res.status(500).json({ message: "Failed to create expo.", error: err.message });
  }
};

// PUT /api/expos/:id (admin)
export const updateExpo = async (req, res) => {
  try {
    const updated = await Expo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Expo not found." });
    return res.json(updated);
  } catch (err) {
    return res.status(500).json({ message: "Failed to update expo.", error: err.message });
  }
};

// DELETE /api/expos/:id (admin)
export const deleteExpo = async (req, res) => {
  try {
    const deleted = await Expo.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Expo not found." });
    await Booth.deleteMany({ expoId: req.params.id });
    return res.json({ message: "Expo deleted." });
  } catch (err) {
    return res.status(500).json({ message: "Failed to delete expo.", error: err.message });
  }
};
