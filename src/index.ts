import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    application: "Kova",
    message: "Kova backend is running."
  });
});

app.listen(PORT, () => {
  console.log(`Kova server running at http://localhost:${PORT}`);
});
