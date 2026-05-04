import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  completedProblems: [{ type: mongoose.Schema.Types.ObjectId, ref: "Problem" }],
});

export default mongoose.model("User", userSchema);
