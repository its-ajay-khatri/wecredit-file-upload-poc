import { Storage } from "@google-cloud/storage";

const storage = new Storage({
  keyFilename: process.env.GCS_KEY_FILE
});

export default storage;