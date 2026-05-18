import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRoute from "./routes/chat.js";

dotenv.config();
console.log(process.env.GEMINI_API_KEY);

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/chat", chatRoute);

app.get("/", (req, res) => {
  res.send("API Running");
});

app.listen(3001, () => {
  console.log("Server running on 3001");
});