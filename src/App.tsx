import React, { useState } from "react";
import * as Lucide from "lucide-react";
import LiveWebsite from "./components/LiveWebsite";
import AiConsultant from "./components/AiConsultant";

export default function App() {
  const [isAiOpen, setIsAiOpen] = useState<boolean>(false);

  return (
    <div className="relative min-h-screen bg-slate-50 font-sans selection:bg-[#0f766e] selection:text-white antialiased">
      {/* Live Website Component */}
      <LiveWebsite />

      {/* Floating Sparkles Button for AI Consultant */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsAiOpen(true)}
          className="flex items-center gap-2 bg-[#0f766e] hover:bg-[#0d5e58] text-white px-5 py-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 group font-sans font-bold text-xs uppercase tracking-wider cursor-pointer border border-teal-500/20"
          title="Asesor Visual Virtual AI"
        >
          <Lucide.Sparkles className="w-4 h-4 text-amber-300 animate-pulse group-hover:rotate-12 transition-transform" />
          <span>Preguntar al Asesor AI</span>
        </button>
      </div>

      {/* Floating AI Consultant Chat panel DRAWER */}
      {isAiOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Overlay background */}
          <div
            onClick={() => setIsAiOpen(false)}
            className="absolute inset-0 bg-slate-950/45 backdrop-blur-xs transition-opacity duration-300"
          />

          {/* Chat Container Drawer */}
          <div className="relative w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 z-10 animate-slide-in">
            {/* Header with Close option */}
            <div className="bg-[#0f172a] text-white px-5 py-4 flex justify-between items-center border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Lucide.Sparkles className="w-4.5 h-4.5 text-amber-400 animate-pulse" />
                <div>
                  <span className="font-bold text-xs uppercase tracking-wider block">
                    Asesor de Salud Visual
                  </span>
                  <span className="text-[9px] text-teal-400 font-mono uppercase tracking-widest block">
                    Óptica Escorcia AI
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsAiOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white cursor-pointer"
                title="Cerrar Asesor"
              >
                <Lucide.X className="w-5 h-5" />
              </button>
            </div>

            {/* Inject AI Consultant Chat box */}
            <div className="flex-1 overflow-hidden flex flex-col bg-slate-50 p-2">
              <AiConsultant />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
