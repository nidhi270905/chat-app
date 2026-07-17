
import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";

// 👇 ADD LOGS HERE (TOP - BEFORE config)
console.log("CLOUDINARY CONFIG LOADED");
console.log("API KEY:", process.env.CLOUDINARY_API_KEY);
console.log("CLOUD NAME:", process.env.CLOUDINARY_CLOUD_NAME);

// 👇 CONFIG
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});
console.log("CLOUDINARY LOADED:", process.env.CLOUDINARY_API_KEY);
export default cloudinary;