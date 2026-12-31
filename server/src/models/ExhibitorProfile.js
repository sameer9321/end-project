import mongoose from "mongoose";

const exhibitorProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    companyName: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    website: { type: String, trim: true },
    contactEmail: { type: String, trim: true },
    products: { type: String, trim: true },
    staffList: { type: String, trim: true },
    description: { type: String, trim: true },
    logoUrl: { type: String, trim: true },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("ExhibitorProfile", exhibitorProfileSchema);
