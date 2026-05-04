import { Router } from "express";
import mongoose from "mongoose";
import { authenticate } from "../middleware/auth.js";
import User from "../models/User.js";

const router = Router();

router.use(authenticate);

router.get("/", async (req, res) => {
  const user = await User.findById(req.userId).select("completedProblems");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ completedProblems: user.completedProblems.map((id) => id.toString()) });
});

router.patch("/toggle", async (req, res) => {
  try {
    const problemId = req.body?.problemId;
    if (!problemId || !mongoose.isValidObjectId(problemId)) {
      return res.status(400).json({ message: "Valid problemId required" });
    }

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const idStr = problemId.toString();
    const set = new Set(user.completedProblems.map((id) => id.toString()));
    if (set.has(idStr)) {
      user.completedProblems = user.completedProblems.filter((id) => id.toString() !== idStr);
    } else {
      user.completedProblems.push(problemId);
    }

    await user.save();
    res.json({
      completedProblems: user.completedProblems.map((id) => id.toString()),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to update progress" });
  }
});

export default router;
