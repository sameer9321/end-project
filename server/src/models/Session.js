import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema(
  {
    expoId: { type: mongoose.Schema.Types.ObjectId, ref: "Expo" },
    topic: { type: String, required: true, trim: true },
    speaker: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    timeSlot: { type: String, required: true, trim: true },
    registeredUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

export default mongoose.model("Session", sessionSchema);
