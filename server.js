
const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Gemini API Setup
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
    console.error("GEMINI_API_KEY is missing in .env file");
    process.exit(1);
}

const ai = new GoogleGenAI({
    apiKey: apiKey
});

// NutriLife AI Chatbot
app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || typeof message !== "string" || !message.trim()) {
            return res.status(400).json({
                error: "Please enter a message."
            });
        }

        if (message.length > 4000) {
            return res.status(400).json({
                error: "Message is too long."
            });
        }

        const response = await ai.models.generateContent({
           model: "gemini-3.5-flash-lite",
            contents: message,
            config: {
                systemInstruction: `
                    You are NutriLife AI, a friendly health,
                    nutrition and fitness assistant.

                    Help users with:
                    - Diet and Nutrition
                    - Weight Loss and Weight Gain
                    - Healthy Recipes
                    - Water Intake Guidance
                    - Sleep and Lifestyle Tips

                    Reply in the same language as the user.
                    Give simple and helpful answers.
                    Never diagnose diseases or prescribe medicines.
                    Recommend consulting a qualified doctor
                    for medical concerns.
                `
            }
        });

        res.json({
            reply: response.text
        });

    } catch (error) {

        console.log("\n========== GEMINI ERROR ==========");
        console.log("Message:", error.message);
        console.log("Status:", error.status);
        console.log("Code:", error.code);

        if (error.response) {
            console.log("Response:", error.response);
        }

        console.log("==================================\n");

        res.status(500).json({
            error: "Gemini AI is temporarily unavailable. Please try again."
        });
    }
});

// Server Start
const PORT = 3000;

app.listen(PORT, () => {
    console.log(
        `NutriLife Gemini AI Server running at http://localhost:${PORT}`
    );
});
