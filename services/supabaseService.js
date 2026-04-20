import { createClient } from "@supabase/supabase-js";
import { v4 as uuidv4 } from "uuid";
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = 'https://gtvwkwpugpidegmgckes.supabase.co'

const supabase = createClient(
    supabaseUrl,
    process.env.SUPABASE_KEY
);

const sanitizeFileName = (name) => {
  return name
    .replace(/\s+/g, "_")        // spaces → underscore
    .replace(/[^\w.-]/g, "");    // remove special chars
};


export const uploadToStorage = async (file) => {
  
  const cleanName = sanitizeFileName(file.originalname);
  const fileName = `${Date.now()}-${uuidv4()}-${cleanName}`;

  const { data, error } = await supabase.storage
    .from(process.env.SUPABASE_BUCKET_NAME)
    .upload(fileName, file.buffer, {
      contentType: file.mimetype
    });

  if (error) throw error;

  const { data: publicUrlData } = supabase.storage
    .from(process.env.SUPABASE_BUCKET_NAME)
    .getPublicUrl(fileName);

  return {
    storedName: fileName,
    url: publicUrlData.publicUrl
  };
};