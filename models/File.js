import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
  original_name: String,
  stored_name: String,
  cloud_path: String,
  public_url: String,
  size: Number,
  mime_type: String,
}, { timestamps: true });

export default mongoose.model("File", fileSchema);