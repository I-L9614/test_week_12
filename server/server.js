import express from "express";
import cors from "cors";
import router from "./routes/terrorists.js";


const port = 5000;

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

app.use('',router)

app.listen(port, async () => {
  console.log(`API running on http://localhost:${port}`);
});