import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, MessageSquare, AlertCircle, RefreshCw } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AiConsultant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "¡Hola! Bienvenido al **Asistente de Salud Visual de Óptica Escorcia**. Estoy aquí para orientarle sobre el cuidado de sus ojos, recomendarle monturas y lentes según sus necesidades, o guiarle para agendar su cita en nuestra sede de Apartadó.\n\nPuede preguntarme sobre temas de salud visual como:\n\n* *'¿Cómo puedo reducir la fatiga visual si trabajo todo el día frente a la pantalla?'*\n* *'¿Qué diferencia hay entre los lentes Blue-Cut y los antirreflejo comunes?'*\n* *'¿Cuáles son las señales de que mi hijo necesita gafas?'*\n* *'¿Dónde queda su consultorio en Apartadó y en qué horarios atienden?'*",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    if (!textToSend) setInput("");
    setError(null);

    const userMessage: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          // Extract last 4 turns for chat history to keep it lightweight and smart
          history: messages.slice(-4).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error("No se pudo obtener respuesta del servidor de consultoría AI.");
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }

      const assistantMessage: Message = {
        role: "assistant",
        content: data.text || "Disculpe, no obtuve una respuesta válida del motor de IA.",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error("AI Chat Error:", err);
      setError(err?.message || "Ocurrió un error al comunicarse con la inteligencia artificial de Sinergia.");
    } finally {
      setIsLoading(false);
    }
  };

  // Quick prompt buttons
  const quickPrompts = [
    { label: "💻 Fatiga Visual & Pantallas", text: "Tengo cansancio y sequedad en los ojos por estar en el computador. ¿Qué me recomiendan?" },
    { label: "🤓 Lentes con Filtro Azul", text: "¿Qué son los lentes con filtro Blue-Cut y qué ventajas tienen?" },
    { label: "🧒 Salud Ocular Infantil", text: "¿Cuáles son los síntomas que indican que mi hijo necesita usar gafas?" },
    { label: "📍 Sede y Horarios", text: "¿Dónde están ubicados en Apartadó, cómo llego y en qué horarios atienden?" }
  ];

  return (
    <div className="my-8 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-6 flex flex-col h-[600px]">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-dark flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-950 font-sans tracking-tight">
              Asesor de Salud Visual (AI)
            </h3>
            <p className="text-[10px] text-teal-700 font-semibold uppercase tracking-wider">
              Óptica Escorcia • Inteligencia Médica & Guía de Estilo
            </p>
          </div>
        </div>
        <span className="text-[10px] bg-slate-100 border border-slate-200 rounded px-2 py-0.5 font-mono text-slate-500">
          Modelo: Gemini 3.5 Flash
        </span>
      </div>

      {/* Messages List Area */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-4 mb-4 custom-scrollbar">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex flex-col max-w-[85%] ${
              m.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
            }`}
          >
            <span className="text-[9px] font-mono text-slate-400 mb-1">
              {m.role === "user" ? "Usted" : "Asesor Óptica Escorcia"}
            </span>
            <div
              className={`p-3.5 rounded-xl text-xs leading-relaxed whitespace-pre-wrap font-sans ${
                m.role === "user"
                  ? "bg-brand-dark text-white rounded-tr-none"
                  : "bg-slate-50 text-slate-800 rounded-tl-none border border-slate-200/50"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex flex-col items-start max-w-[85%]">
            <span className="text-[9px] font-mono text-slate-400 mb-1">Asesor Óptica Escorcia</span>
            <div className="bg-slate-50 border border-slate-200/50 p-3 rounded-xl rounded-tl-none flex items-center gap-2 text-xs text-slate-500">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-slate-600" />
              <span>Analizando y redactando recomendaciones clínicas...</span>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-rose-50 border border-rose-200 p-3 rounded-xl text-xs text-rose-800 flex items-start gap-2 max-w-md">
            <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block">Error de Consultoría AI</span>
              <p>{error}</p>
              <span className="text-[10px] text-rose-600 block mt-1">
                Asegúrese de configurar su API Key en la pestaña de Secrets en AI Studio.
              </span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts Grid */}
      <div className="mb-4">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
          Consultas de salud visual frecuentes:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {quickPrompts.map((qp, i) => (
            <button
              key={i}
              id={`quick-prompt-${i}`}
              onClick={() => handleSend(qp.text)}
              className="text-left text-[10px] p-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-700 hover:text-slate-950 font-medium transition-all"
            >
              {qp.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          id="consultant-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Pregunte sobre cuidado ocular, lentes o citas..."
          className="flex-1 text-xs border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#0f766e] focus:border-[#0f766e] bg-slate-50/50"
        />
        <button
          type="submit"
          id="send-chat-btn"
          className="bg-brand-dark hover:bg-slate-800 text-white rounded-xl px-4 py-2.5 flex items-center justify-center transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
