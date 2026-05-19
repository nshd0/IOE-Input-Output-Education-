import express from "express";
import path from "path";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Initialize Gemini API
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY as string,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// TeacherOS API Routes
app.post("/api/teacher/lesson-plan", async (req, res) => {
  try {
    const { topic, grade, subject, duration, objectives } = req.body;
    
    const prompt = `Generate a detailed lesson plan based on the NCF (National Curriculum Framework) for Indian schools.
    Topic: ${topic}
    Grade: ${grade}
    Subject: ${subject}
    Duration: ${duration}
    Specific Objectives: ${objectives || "General NCF alignment"}
    
    The lesson plan should include:
    1. Learning Outcomes (NCF-aligned)
    2. Introduction (Engagement)
    3. Main Activity (Exploration)
    4. Explanation (Content delivery)
    5. Conclusion (Consolidation)
    6. Assessment/Homework idea
    
    Format the output in clean Markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    res.json({ content: response.text });
  } catch (error: any) {
    console.error("Error generating lesson plan:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/teacher/assessment", async (req, res) => {
  try {
    const { topic, grade, itemType, count } = req.body;
    
    const prompt = `Generate an assessment for Grade ${grade} students in India.
    Topic: ${topic}
    Item Type: ${itemType} (e.g., MCQ, Short Answer, True/False)
    Quantity: ${count}
    
    Ensure items are tagged with Bloom's Taxonomy levels (Recall, Understanding, Application, Analysis).
    Provide an answer key at the end.
    
    Format the output in clean Markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    res.json({ content: response.text });
  } catch (error: any) {
    console.error("Error generating assessment:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/teacher/feedback", async (req, res) => {
  try {
    const { studentWork, feedbackTone } = req.body;
    
    const prompt = `As a supportive Indian teacher, provide constructive feedback on the following student work.
    Tone: ${feedbackTone} (e.g., Encouraging, Detailed, Brief)
    Work: ${studentWork}
    
    Differentiate the feedback to highlight strengths and 2-3 specific areas for improvement.
    
    Format the output in clean Markdown.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    res.json({ content: response.text });
  } catch (error: any) {
    console.error("Error generating feedback:", error);
    res.status(500).json({ error: error.message });
  }
});

// Vite Middleware & Static Serving
async function startServer() {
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
