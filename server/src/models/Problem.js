import mongoose from "mongoose";

const levelEnum = ["Easy", "Medium", "Tough"];

const problemSchema = new mongoose.Schema({
  chapter: { type: mongoose.Schema.Types.ObjectId, ref: "Chapter", required: true },
  subtopic: String,
  title: { type: String, required: true },
  orderIndex: { type: Number, default: 0 },
  youtubeUrl: String,
  leetcodeUrl: String,
  codeforcesUrl: String,
  articleUrl: String,
  level: { type: String, enum: levelEnum, default: "Medium" },
});

problemSchema.index({ chapter: 1, orderIndex: 1 });

export default mongoose.model("Problem", problemSchema);
