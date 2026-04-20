import File from '../models/File.js'
import Log from "../models/Log.js";
// import { uploadToGCS } from "../services/gcsService.js";
import { uploadToStorage } from '../services/supabaseService.js';
import { logger } from "../utils/logger.js";

const allowedTypes = [
  "image/jpeg",
  "image/png",
  "application/pdf",
  "text/plain"
];

const blockedExt = [".exe", ".sh", ".bat"];

export const uploadFile = async (req, res) => {
  const traceId = Date.now().toString();

  logger.info("Upload request received", { traceId });

  try {
    if (!req.file) {
      logger.warn("No file provided", { traceId });
      return res.status(400).json({ error: "File required" });
    }

    logger.info("File received", {
      traceId,
      fileName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size
    });

    if (!allowedTypes.includes(req.file.mimetype)) {
      logger.warn("Unsupported file type", {
        traceId,
        mimeType: req.file.mimetype
      });
      return res.status(415).json({ error: "Unsupported file type" });
    }

    if (blockedExt.some(ext => req.file.originalname.endsWith(ext))) {
      logger.warn("Blocked executable file attempt", {
        traceId,
        fileName: req.file.originalname
      });
      return res.status(400).json({ error: "Executable not allowed" });
    }

    await Log.create({
      trace_id: traceId,
      action: "UPLOAD_INIT",
      status: "STARTED"
    });

    logger.info("Uploading to GCS started", { traceId });

    // const result = await uploadToGCS(req.file);
    const result = await uploadToStorage(req.file);

    logger.info("Upload to GCS completed", {
      traceId,
      storedName: result.storedName,
      duration: result.duration
    });

    const fileDoc = await File.create({
      original_name: req.file.originalname,
      stored_name: result.storedName,
      cloud_path: result.storedName,
      public_url: result.url,
      size: req.file.size,
      mime_type: req.file.mimetype,
    });

    logger.info("File metadata saved to DB", {
      traceId,
      fileId: fileDoc._id
    });

    await Log.create({
      trace_id: traceId,
      action: "UPLOAD_SUCCESS",
      status: "SUCCESS"
    });

    logger.info("Upload flow completed successfully", { traceId });

    res.json({
      fileId: fileDoc._id,
      url: result.url
    });

  } catch (err) {
    logger.error("Upload failed", {
      traceId,
      error: err.message,
      stack: err.stack
    });

    await Log.create({
      trace_id: traceId,
      action: "UPLOAD_FAIL",
      status: "FAILED",
      error_message: err.message
    });

    res.status(500).json({ error: "Upload failed" });
  }
};

export const getFile = async (req, res) => {
  const traceId = Date.now().toString();

  logger.info("Fetch file request received", {
    traceId,
    fileId: req.params.id
  });

  try {
    const file = await File.findById(req.params.id);

    if (!file) {
      logger.warn("File not found", {
        traceId,
        fileId: req.params.id
      });
      return res.status(404).json({ error: "Not found" });
    }

    logger.info("File fetched successfully", {
      traceId,
      fileId: file._id
    });

    res.json(file);

  } catch (err) {
    logger.error("Error fetching file", {
      traceId,
      error: err.message
    });

    res.status(500).json({ error: "Internal server error" });
  }
};