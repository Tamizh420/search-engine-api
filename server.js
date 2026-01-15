import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());

app.get("/search", async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const response = await axios.get("https://serpapi.com/search", {
      params: {
        q: query,
        api_key: process.env.SERP_API_KEY,
        engine: "google_ai_mode",
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Search failed" });
  }
});

app.listen(5000, () => {
  console.log("Search API running on http://localhost:5000");
});
