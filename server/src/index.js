import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import sheetRoutes from "./routes/sheet.js";
import progressRoutes from "./routes/progress.js";
import { ensureProductionConfig } from "./config/env.js";

ensureProductionConfig();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientDist = path.resolve(__dirname, "../../client/dist");
const SERVE_UI = fs.existsSync(path.join(clientDist, "index.html"));

const app = express();

if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

const PORT = process.env.PORT || 5000;

const corsOrigin = SERVE_UI
  ? true
  : process.env.CLIENT_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: corsOrigin,
    credentials: true,
  })
);
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/sheet", sheetRoutes);
app.use("/api/progress", progressRoutes);

app.get("/api/health", (_, res) => res.json({ ok: true }));

if (SERVE_UI) {
  app.use(express.static(clientDist));
  app.get(/^(?!\/api\b).*/, (_req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

async function main() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/dsa-sheet";
  await mongoose.connect(uri);
  console.log("MongoDB connected");

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Listening on port ${PORT} (NODE_ENV=${process.env.NODE_ENV || "development"})`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
