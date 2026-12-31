import mongoose from "mongoose";

const boothSchema = new mongoose.Schema(
  {
    expoId: { type: mongoose.Schema.Types.ObjectId, ref: "Expo", required: true },
    code: { type: String, required: true, trim: true },
    zone: { type: String, required: true, trim: true },
    size: { type: String, default: "3x3m" },
    status: {
      type: String,
      enum: ["available", "reserved"],
      default: "available",
    },
    exhibitorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  },
  { timestamps: true }
);

export default mongoose.model("Booth", boothSchema);
