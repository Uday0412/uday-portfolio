import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import { profile, projects, services } from "./data/portfolio.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const clientOrigin = process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: clientOrigin }));
app.use(express.json());

let mongoReady = false;

const contactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    projectType: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

const Contact = mongoose.models.Contact || mongoose.model("Contact", contactSchema);

if (process.env.MONGODB_URI) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
      mongoReady = true;
      console.log("MongoDB connected");
    })
    .catch((error) => {
      console.warn("MongoDB unavailable, running in demo mode:", error.message);
    });
} else {
  console.log("MONGODB_URI not set, running in demo mode");
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, mongoReady });
});

app.get("/api/profile", (_req, res) => {
  res.json({ profile, services });
});

app.get("/api/projects", (_req, res) => {
  res.json({ projects });
});

app.post("/api/contact", async (req, res) => {
  const { name, email, projectType, message } = req.body;

  if (!name || !email || !projectType || !message) {
    return res.status(400).json({ error: "Please fill every field." });
  }

  if (mongoReady) {
    await Contact.create({ name, email, projectType, message });
  } else {
    console.log("Demo contact request:", { name, email, projectType, message });
  }

  return res.status(201).json({
    message: "Thanks! Your project request has been received."
  });
});

const server = app.listen(port, () => {
  console.log(`Portfolio API running on http://localhost:${port}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${port} is already in use. Stop the old backend or set a different PORT in server/.env.`);
    process.exit(1);
  }

  throw error;
});
