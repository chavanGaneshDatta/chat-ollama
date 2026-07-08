import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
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
            "http://localhost:11434/api/generate",
            {
                model: "llama3.2",
                prompt: message,
                stream: false,
            },
            {
                headers: {
                    "Content-Type": "application/json",
                },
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

app.listen(3000, () => {
    console.log("Server started on port 3000");
});