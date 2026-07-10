import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
}));

app.use(express.json());

app.get("/health", (req, res) => {
    res.json({
        message: "Server OK",
    });
});

app.post("/chat", async (req, res) => {
    try {
        const { message } = req.body;

        const response = await axios.post(
            `${process.env.OLLAMA_URL}/api/generate`,
            {
                model: process.env.OLLAMA_MODEL || "llama3.2",
                prompt: message,
                stream: false,
            }
        );

        res.json(response.data);

    } catch (err) {
        console.error(err.message);

        res.status(500).json({
            error: "Failed to communicate with Ollama",
        });
    }
});

app.use(express.static(path.join(__dirname, "public")));

app.get("/{*any}", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.SERVER_PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});