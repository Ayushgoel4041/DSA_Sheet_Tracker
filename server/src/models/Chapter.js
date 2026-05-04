import mongoose from "mongoose";

const chapterSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  summary: String,
  orderIndex: { type: Number, default: 0 },
});

export default mongoose.model("Chapter", chapterSchema);
