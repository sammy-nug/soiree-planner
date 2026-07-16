import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Endpoint to suggest a themed cocktail using Gemini
app.post("/api/gemini/suggest-drink", async (req, res) => {
  const { nightNumber, theme, preferences } = req.body;

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ 
      error: "Gemini API key is not configured in this workspace. Please set it in Settings > Secrets." 
    });
  }

  const prompt = `Create a unique, beautifully named signature summer evening cocktail (or mocktail if preferred) for Night ${nightNumber} of a summer soirée.
  Night details: Night ${nightNumber} of a 3-night summer soirée.
  Preferred theme: ${theme || "warm summer dusk, string lights, golden sunset vibe"}
  Specific preferences or ingredients to include/exclude: ${preferences || "none"}.
  Make it sound appetizing, elegant, and perfectly fit for a magical summer twilight gathering. Include name, a beautiful sensory description, a list of ingredients, and brief instructions.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: {
              type: Type.STRING,
              description: "An elegant, poetic name for the summer evening drink."
            },
            description: {
              type: Type.STRING,
              description: "A gorgeous, sensory description capturing the vibe of a warm summer night under string lights."
            },
            ingredients: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of ingredients with precise or relative quantities."
            },
            instructions: {
              type: Type.STRING,
              description: "Simple, concise instructions on how to prepare and serve the cocktail."
            }
          },
          required: ["name", "description", "ingredients", "instructions"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response content from Gemini.");
    }
    const drinkSuggestion = JSON.parse(text);
    return res.json(drinkSuggestion);
  } catch (error: any) {
    console.error("Gemini Suggest Drink Error:", error);
    return res.status(500).json({ error: error.message || "Failed to generate drink recommendation." });
  }
});

// Endpoint to generate custom party toast / invitations / announcements
app.post("/api/gemini/generate-invitation", async (req, res) => {
  const { hostName, guests, drinks, customizedNote } = req.body;

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({ 
      error: "Gemini API key is not configured in this workspace. Please set it in Settings > Secrets." 
    });
  }

  const guestCount = guests ? guests.filter((g: any) => g.status === 'Attending').length : 0;
  const guestListStr = guests ? guests.map((g: any) => `- ${g.name} (Plus one: ${g.plusOne ? g.plusOneName || 'Yes' : 'No'})`).join("\n") : "";
  const drinksStr = drinks ? drinks.map((d: any, i: number) => `Night ${i + 1}: ${d.name} (${d.description})`).join("\n") : "";

  const prompt = `Write a warm, poetic, and highly inviting welcome letter or toast for a 3-night summer soirée.
  Host Name: ${hostName || "Our Host"}
  Current Confirmed Guest Count: ${guestCount} attending.
  Guest list details:
  ${guestListStr}

  Featured Signature Drinks:
  ${drinksStr}

  Special vibe request or specific instruction: ${customizedNote || "string-light energy, glowing amber sky, laughter, and late-night talks."}

  Draft a short, evocative welcome note (2-3 paragraphs) that the host can share in a message or read on opening night. Make it feel incredibly cozy, exclusive, and glowing with the spirit of summer friendship.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a master of hospitality and poetic event copywriting. You write descriptions that feel warm, cozy, tactile, and glow with amber twilight energy."
      }
    });

    return res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini Invitation Error:", error);
    return res.status(500).json({ error: error.message || "Failed to generate welcome toast." });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
