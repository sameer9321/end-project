import ExhibitorProfile from "../models/ExhibitorProfile.js";

// GET /api/exhibitors (public directory / admin list)
export const getExhibitors = async (req, res) => {
  try {
    const { category, q } = req.query;
    const filter = {};
    if (category && category !== "all") filter.category = category;
    if (q) {
      filter.$or = [
        { companyName: { $regex: q, $options: "i" } },
        { products: { $regex: q, $options: "i" } },
      ];
    }

    const profiles = await ExhibitorProfile.find(filter).sort({ createdAt: -1 });
    return res.json(profiles);
  } catch (err) {
    return res.status(500).json({ message: "Failed to load exhibitors.", error: err.message });
  }
};

// PUT /api/exhibitors/profile (exhibitor)
export const upsertMyProfile = async (req, res) => {
  try {
    const updates = {
      companyName: req.body.companyName?.trim(),
      category: req.body.category?.trim(),
      website: req.body.website?.trim(),
      contactEmail: req.body.contactEmail?.trim(),
      products: req.body.products?.trim(),
      staffList: req.body.staffList?.trim(),
      description: req.body.description?.trim(),
    };

    if (req.file) {
      updates.logoUrl = `/uploads/${req.file.filename}`;
    }

    const profile = await ExhibitorProfile.findOneAndUpdate(
      { userId: req.user.id },
      { $set: updates },
      { new: true, upsert: true, runValidators: true }
    );

    return res.json(profile);
  } catch (err) {
    return res.status(500).json({ message: "Failed to update profile.", error: err.message });
  }
};

// PATCH /api/exhibitors/:id/status (admin)
export const updateExhibitorStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status value." });
    }

    const profile = await ExhibitorProfile.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!profile) return res.status(404).json({ message: "Exhibitor profile not found." });

    return res.json(profile);
  } catch (err) {
    return res.status(500).json({ message: "Failed to update status.", error: err.message });
  }
};
