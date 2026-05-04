import { Router } from "express";
import Chapter from "../models/Chapter.js";
import Problem from "../models/Problem.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const chapters = await Chapter.find().sort({ orderIndex: 1 }).lean();
    const problems = await Problem.find().sort({ orderIndex: 1 }).lean();

    const byChapter = {};
    for (const p of problems) {
      const key = p.chapter.toString();
      if (!byChapter[key]) byChapter[key] = [];
      byChapter[key].push(p);
    }

    const payload = chapters.map((c) => ({
      ...c,
      problems: byChapter[c._id.toString()] || [],
    }));

    res.json(payload);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to load sheet" });
  }
});

export default router;
