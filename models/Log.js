import mongoose from "mongoose";

const logSchema = new mongoose.Schema({
  trace_id: String,
  action: String,
  status: String,
  error_message: String,
}, { timestamps: true });

export default mongoose.model("Log", logSchema);