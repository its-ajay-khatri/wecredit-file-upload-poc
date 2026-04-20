import storage from "../config/gcs.js";
import { v4 as uuidv4 } from "uuid";

const bucket = storage.bucket(process.env.GCS_BUCKET_NAME);

export const uploadToGCS = (file) => {
  return new Promise((resolve, reject) => {
    const uniqueName = `${Date.now()}-${uuidv4()}-${file.originalname}`;
    const blob = bucket.file(uniqueName);

    const start = Date.now();

    const stream = blob.createWriteStream({
      resumable: false,
      contentType: file.mimetype,
    });

    stream.on("error", (err) => reject({ err, start }));

    stream.on("finish", async () => {
      const url = `https://storage.googleapis.com/${bucket.name}/${uniqueName}`;

      resolve({
        storedName: uniqueName,
        url,
        duration: Date.now() - start,
      });
    });

    stream.end(file.buffer);
  });
};