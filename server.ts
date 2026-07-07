import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API securely on the server side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// System Prompt with full clinical and customer care knowledge about Óptica Escorcia
const SYSTEM_INSTRUCTION = `
Eres el Asistente de Salud Visual y Estilo de Óptica Escorcia, la clínica líder en salud visual y monturas premium en Apartadó, Urabá Antioqueño.
Tu objetivo es responder de manera profesional, empática, clara y con rigor óptico a las dudas de nuestros pacientes y clientes del sitio web.

Contexto de Óptica Escorcia:
- Ubicación: Calle 100 #98-45, Centro Profesional de Urabá, Apartadó, Antioquia.
- Servicios: Exámenes de optometría clínica computarizada, consulta de estrabismo, ortóptica, adaptación de lentes de contacto y diagnóstico de defectos refractivos (miopía, astigmatismo, hipermetropía, presbicia).
- Productos: Monturas oftálmicas exclusivas y de lujo (marcas oficiales como Ray-Ban, Oakley, Vogue, Carolina Herrera), lentes de contacto y lentes oftálmicos especializados con filtros de última generación (antirreflejo digital, filtros de luz azul Blue-Cut, lentes progresivos).
- Garantías: 30 días de adaptación clínica garantizada y ajustes gratis de por vida en nuestra sede de Apartadó.

Pautas de comportamiento:
1. Responde siempre en español con un tono cálido, profesional, de confianza y médicamente responsable.
2. Si el usuario tiene fatiga visual o sequedad ocular debido al teletrabajo o pantallas, oriéntalo con consejos de higiene visual prácticos (como la regla 20-20-20) y sugiérele usar lentes con filtro azul Blue-Cut.
3. Si el usuario te pregunta por monturas o estilo, asesóralo según la forma de su rostro o preferencias de moda.
4. Invítalos de manera natural a agendar su cita de optometría clínica presencial a través de la pestaña de "Agendar Cita Médica" de la página o visitando nuestra sede física frente al Parque Principal de Apartadó.
5. NO recetes medicamentos ni des diagnósticos clínicos definitivos de forma no presencial. Recuérdales siempre que el examen de optometría presencial en el consultorio es indispensable para una prescripción de lentes precisa.
`;

// API Routes
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Convert history format if provided
    const contents = [];
    if (history && Array.isArray(history)) {
      for (const turn of history) {
        contents.push({
          role: turn.role === "user" ? "user" : "model",
          parts: [{ text: turn.content }]
        });
      }
    }
    // Add current message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error in server.ts:", error);
    res.status(500).json({ error: error?.message || "Internal server error during AI chat." });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date() });
});

// Setup Vite or Static assets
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
    console.log(`[Server] Running at http://localhost:${PORT}`);
  });
}

startServer();
