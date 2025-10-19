import express from "express";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import path from "path";
import axios from "axios"; // for Gemini AI API (assuming API key)

const app = express();
app.use(cors());

// File upload config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Ensure uploads folder exists
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

// Upload endpoint
app.post("/upload", upload.single("report"), async (req, res) => {
  try {
    const filePath = req.file.path;
    const fileContent = fs.readFileSync(filePath, "utf8"); // assuming text file

    // Call Gemini AI for summary (replace with actual API)
    const summary = await getGeminiSummary(fileContent);

    res.json({ success: true, summary });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

async function getGeminiSummary(text) {
  // Replace with your Gemini AI API call
  const response = await axios.post("https://gemini-api.example.com/summarize", {
    text,
    apiKey: "AIzaSyAZhGQZYO0I9cXyxMxmUZfhFdRVQ2pQ0E8",
  });
  return response.data.summary;
}

app.listen(5000, () => console.log("Server running on port 5000"));
