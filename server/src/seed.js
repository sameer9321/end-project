import "dotenv/config";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import ExhibitorProfile from "./models/ExhibitorProfile.js";
import Expo from "./models/Expo.js";
import Booth from "./models/Booth.js";
import Session from "./models/Session.js";

const DEFAULT_PASSWORD = process.env.SEED_PASSWORD || "ChangeMe@123";

const upsertUser = async ({ name, email, role, companyName }) => {
  const normalizedEmail = email.toLowerCase().trim();
  const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, 12);

  return User.findOneAndUpdate(
    { email: normalizedEmail },
    {
      $setOnInsert: {
        name,
        email: normalizedEmail,
        passwordHash,
        role,
        ...(companyName ? { companyName } : {}),
      },
    },
    { new: true, upsert: true }
  );
};

const seed = async () => {
  try {
    await connectDB();

    const admin = await upsertUser({
      name: "System Admin",
      email: "admin@ems-sameer.local",
      role: "admin",
    });

    const exhibitorUser = await upsertUser({
      name: "Ayesha Tariq",
      email: "exhibitor@ems-sameer.local",
      role: "exhibitor",
      companyName: "Karachi Cloud Systems",
    });

    const attendee = await upsertUser({
      name: "Bilal Ahmed",
      email: "attendee@ems-sameer.local",
      role: "attendee",
    });

    await ExhibitorProfile.findOneAndUpdate(
      { userId: exhibitorUser._id },
      {
        $setOnInsert: {
          userId: exhibitorUser._id,
          companyName: "Karachi Cloud Systems",
          category: "Cloud & Infrastructure",
          contactEmail: exhibitorUser.email,
          products: "Edge Kubernetes, Managed Observability, Zero-Trust Gateways",
          description: "Enterprise cloud infrastructure exhibitor.",
          status: "approved",
        },
      },
      { new: true, upsert: true }
    );

    const expoTitle = "Karachi Tech & Expo 2027";
    let expo = await Expo.findOne({ title: expoTitle });

    if (!expo) {
      expo = await Expo.create({
        title: expoTitle,
        theme: "AI, Cloud & Enterprise Systems",
        date: new Date("2027-03-15T09:00:00.000Z"),
        location: "Expo Centre Karachi, Hall A",
        totalBooths: 12,
        description: "Sample seeded expo for end-to-end EMS verification.",
        createdBy: admin._id,
      });
    }

    const existingBooths = await Booth.countDocuments({ expoId: expo._id });
    if (existingBooths === 0) {
      const boothDocs = Array.from({ length: expo.totalBooths }, (_, idx) => ({
        expoId: expo._id,
        code: `A-${101 + idx}`,
        zone: idx < 6 ? "Hall A" : "Hall B",
        size: "3x3m",
        status: idx === 0 ? "reserved" : "available",
        exhibitorId: idx === 0 ? exhibitorUser._id : null,
      }));
      await Booth.insertMany(boothDocs);
    }

    const sessionTopic = "Opening Keynote: Scaling Real-Time Event Platforms";
    await Session.findOneAndUpdate(
      { expoId: expo._id, topic: sessionTopic },
      {
        $setOnInsert: {
          expoId: expo._id,
          topic: sessionTopic,
          speaker: "Dr. Kamran Siddiqui",
          location: "Main Auditorium",
          timeSlot: "2027-03-15 10:00 - 11:00 PKT",
          registeredUsers: [attendee._id],
        },
      },
      { new: true, upsert: true }
    );

    console.log("Seed completed.");
    console.log(`Default password for seeded accounts: ${DEFAULT_PASSWORD}`);
    console.table([
      { role: "admin", email: admin.email },
      { role: "exhibitor", email: exhibitorUser.email },
      { role: "attendee", email: attendee.email },
    ]);
  } catch (err) {
    console.error("Seed failed:", err);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seed();
