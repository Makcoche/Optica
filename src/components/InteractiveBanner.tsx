import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Terminal, 
  Volume2, 
  VolumeX,
  Clock, 
  ShieldCheck, 
  Copy, 
  Check, 
  Eye, 
  Calendar, 
  MousePointerClick,
  FileCode2
} from "lucide-react";
import bannerData from "../data/banners.json";

interface BannerSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaAction: string;
  stats: string;
  statsLabel: string;
  gradient: string;
  badgeColor: string;
  accentColor: string;
  description: string;
}

interface InteractiveBannerProps {
  onActionTrigger: (action: string) => void;
  speakText: (text: string) => void;
  screenReaderActive: boolean;
}

export default function InteractiveBanner({ 
  onActionTrigger, 
  speakText,
  screenReaderActive 
}: InteractiveBannerProps) {
  const slides = bannerData as BannerSlide[];
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [autoplaySpeed, setAutoplaySpeed] = useState<number>(5000); // ms
  const [showJsonInspector, setShowJsonInspector] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [narratorEnabled, setNarratorEnabled] = useState<boolean>(false);
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-narration or voice announcement when slide changes (if either is enabled)
  useEffect(() => {
    if (narratorEnabled || screenReaderActive) {
      const activeSlide = slides[currentIndex];
      speakText(`Campaña: ${activeSlide.badge}. ${activeSlide.title}. ${activeSlide.subtitle}`);
    }
  }, [currentIndex, narratorEnabled, screenReaderActive]);

  // Autoplay loop
  useEffect(() => {
    if (autoplayTimerRef.current) {
      clearInterval(autoplayTimerRef.current);
    }

    if (isPlaying) {
      autoplayTimerRef.current = setInterval(() => {
        handleNext();
      }, autoplaySpeed);
    }

    return () => {
      if (autoplayTimerRef.current) {
        clearInterval(autoplayTimerRef.current);
      }
    };
  }, [isPlaying, currentIndex, autoplaySpeed]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const activeSlide = slides[currentIndex];

  const handleCopyJson = () => {
    const rawJson = JSON.stringify(activeSlide, null, 2);
    navigator.clipboard.writeText(rawJson);
    setIsCopied(true);
    speakText("Código JSON copiado al portapapeles.");
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className={`relative w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-800 bg-gradient-to-br ${activeSlide.gradient} transition-all duration-500`}>
      
      {/* Decorative vector matrix elements */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none z-0" />
      <div className="absolute top-0 right-0 w-[500px] h-[300px] bg-red-500/5 blur-[120px] pointer-events-none z-0 rounded-full" />
      <div className="absolute bottom-0 left-[20%] w-[350px] h-[200px] bg-blue-500/5 blur-[90px] pointer-events-none z-0 rounded-full" />

      {/* Interactive top configuration bar */}
      <div className="bg-slate-900/95 border-b border-slate-800/80 px-6 py-3 flex flex-wrap items-center justify-between gap-4 relative z-10 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="font-mono text-[10px] text-red-400 tracking-widest uppercase font-bold">
            BANNER MULTIMEDIA INTERACTIVO
          </span>
          <span className="text-[9px] bg-slate-800 border border-slate-700 text-slate-400 px-2 py-0.5 rounded font-mono uppercase">
            Campañas {currentIndex + 1} de {slides.length}
          </span>
        </div>

        {/* Live Controls */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px]">
          {/* Autoplay Speed Select */}
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800/80 rounded-lg px-2.5 py-1">
            <span className="text-slate-500 text-[9px] uppercase">VELOCIDAD:</span>
            <select 
              value={autoplaySpeed}
              onChange={(e) => {
                setAutoplaySpeed(Number(e.target.value));
                speakText(`Velocidad de transición ajustada a ${Number(e.target.value) / 1000} segundos.`);
              }}
              className="bg-transparent text-red-400 font-bold focus:outline-none cursor-pointer border-none p-0 pr-1 text-[10px]"
            >
              <option value="3000" className="bg-slate-950 text-white">3s</option>
              <option value="5000" className="bg-slate-950 text-white">5s</option>
              <option value="8000" className="bg-slate-950 text-white">8s</option>
            </select>
          </div>

          {/* Narration Toggle */}
          <button
            onClick={() => {
              const nextState = !narratorEnabled;
              setNarratorEnabled(nextState);
              if (nextState) {
                speakText("Narrador de campañas activado.");
              } else {
                speakText("Narrador desactivado.");
              }
            }}
            className={`px-3 py-1 rounded-lg border flex items-center gap-1.5 transition-all cursor-pointer ${
              narratorEnabled 
                ? "bg-red-500/20 text-red-300 border-red-500/40" 
                : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
            }`}
            title="Narrar automáticamente cada anuncio"
          >
            {narratorEnabled ? <Volume2 className="w-3.5 h-3.5 text-red-400" /> : <VolumeX className="w-3.5 h-3.5 text-slate-500" />}
            <span className="hidden sm:inline">NARRADOR</span>
          </button>

          {/* Play / Pause Toggle */}
          <button
            onClick={() => {
              setIsPlaying(!isPlaying);
              speakText(isPlaying ? "Autoplay en pausa." : "Reanudando reproducción automática.");
            }}
            className={`px-3 py-1 rounded-lg border flex items-center gap-1.5 transition-all cursor-pointer ${
              isPlaying 
                ? "bg-slate-950 border-slate-800 text-red-400" 
                : "bg-amber-500/10 text-amber-300 border-amber-500/30"
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3 h-3 text-red-400 fill-red-400" />
                <span className="hidden sm:inline">REPRODUCIENDO</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span className="hidden sm:inline">PAUSADO</span>
              </>
            )}
          </button>

          {/* JSON Inspector Trigger */}
          <button
            onClick={() => {
              setShowJsonInspector(!showJsonInspector);
              speakText(showJsonInspector ? "Cerrando consola de datos." : "Abriendo consola de datos en tiempo real.");
            }}
            className={`px-3 py-1 rounded-lg border flex items-center gap-1.5 transition-all cursor-pointer ${
              showJsonInspector 
                ? "bg-[#d97706]/25 text-amber-300 border-[#d97706]/40" 
                : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">INSPECTOR JSON</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[420px] relative z-10">
        
        {/* Main Content Area (9 cols if JSON inspector closed, 7 cols if open) */}
        <div className={`p-8 md:p-12 lg:p-14 flex flex-col justify-between transition-all duration-300 ${
          showJsonInspector ? "lg:col-span-7 border-b lg:border-b-0 lg:border-r border-slate-800" : "lg:col-span-9"
        }`}>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="space-y-6 flex-1 flex flex-col justify-center"
            >
              {/* Dynamic Badge */}
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-mono font-bold tracking-widest px-3.5 py-1.5 rounded-full border uppercase ${activeSlide.badgeColor}`}>
                  {activeSlide.badge}
                </span>
                {isPlaying && (
                  <span className="text-[8px] font-mono font-semibold text-slate-500 animate-pulse uppercase tracking-wider">
                    // Siguiente cambio en {autoplaySpeed / 1000}s
                  </span>
                )}
              </div>

              {/* Title & Subtitle */}
              <div className="space-y-3">
                <h2 className="text-2xl md:text-4xl font-black tracking-tight leading-[1.15] text-white font-display">
                  {activeSlide.title}
                </h2>
                <p className="text-slate-300 text-sm md:text-[15px] font-sans font-light leading-relaxed max-w-2xl">
                  {activeSlide.subtitle}
                </p>
              </div>

              {/* Main descriptive block */}
              <p className="text-slate-400 text-xs md:text-[13px] leading-relaxed max-w-xl font-light">
                {activeSlide.description}
              </p>

              {/* Action and stats blocks */}
              <div className="flex flex-wrap items-center gap-6 pt-2">
                <button
                  onClick={() => {
                    onActionTrigger(activeSlide.ctaAction);
                    speakText(`Redireccionando a la sección correspondiente para ${activeSlide.ctaText}`);
                  }}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white text-xs font-bold uppercase tracking-widest px-6 py-3.5 rounded-xl transition-all duration-300 shadow-md flex items-center gap-2 cursor-pointer border border-red-400/20 hover:scale-[1.01]"
                >
                  <MousePointerClick className="w-4 h-4 text-amber-300 animate-pulse" />
                  <span>{activeSlide.ctaText}</span>
                </button>

                {/* Micro stat block */}
                <div className="flex items-center gap-3 bg-slate-900/60 border border-slate-800 rounded-2xl px-4.5 py-2">
                  <span className={`text-xl md:text-2xl font-black font-mono tracking-tight ${activeSlide.accentColor}`}>
                    {activeSlide.stats}
                  </span>
                  <div className="border-l border-slate-800 pl-3">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 block uppercase">
                      {activeSlide.statsLabel}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation bullets & arrow handles */}
          <div className="flex items-center justify-between pt-8 mt-6 border-t border-slate-900">
            {/* Nav Arrows */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  handlePrev();
                  speakText("Campaña anterior");
                }}
                className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-white flex items-center justify-center cursor-pointer transition-colors"
                title="Anterior"
              >
                <ChevronLeft className="w-5 h-5 text-slate-300" />
              </button>
              <button
                onClick={() => {
                  handleNext();
                  speakText("Siguiente campaña");
                }}
                className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-white flex items-center justify-center cursor-pointer transition-colors"
                title="Siguiente"
              >
                <ChevronRight className="w-5 h-5 text-slate-300" />
              </button>
            </div>

            {/* Bullets */}
            <div className="flex items-center gap-2">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => {
                    setCurrentIndex(idx);
                    speakText(`Cargando campaña ${idx + 1}`);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx 
                      ? "w-8 bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" 
                      : "w-2 bg-slate-700 hover:bg-slate-600"
                  }`}
                  title={`Ir al anuncio ${idx + 1}`}
                />
              ))}
            </div>
          </div>

        </div>

        {/* Dynamic JSON Live Code Editor / Console (Always in sync with active slide) */}
        {showJsonInspector ? (
          <div className="lg:col-span-5 bg-[#020617] p-6 flex flex-col justify-between relative overflow-hidden font-mono min-h-[300px]">
            {/* Top terminal bar decoration */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-800/80 mb-4 text-[10px] text-slate-400">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-amber-500" />
                <span className="font-bold tracking-wider text-slate-300 uppercase">console.json_editor</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/20" />
              </div>
            </div>

            {/* Live Synchronized Code Display block */}
            <div className="flex-1 overflow-auto max-h-[320px] text-[11px] leading-relaxed text-slate-300">
              <pre className="p-3.5 bg-slate-950/80 border border-slate-900 rounded-xl overflow-x-auto text-emerald-400 select-all">
                {JSON.stringify(activeSlide, null, 2)}
              </pre>
            </div>

            {/* Micro details panel & action button inside inspector */}
            <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between gap-2 text-[10px]">
              <span className="text-slate-500 uppercase tracking-tight">
                Estado: <span className="text-emerald-400">Sincronizado v1.4</span>
              </span>
              <button
                onClick={handleCopyJson}
                className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white px-3 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                {isCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">¡COPIADO!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>COPIAR JSON</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Subtle High Tech Side panel if JSON inspector is minimized */
          <div className="lg:col-span-3 bg-slate-900/40 p-8 flex flex-col justify-center items-center lg:border-l border-slate-800 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-radial-gradient from-teal-500/5 to-transparent pointer-events-none" />
            
            <Clock className="w-8 h-8 text-slate-600 mb-2 animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
              RESERVA WEB
            </span>
            <span className="text-lg font-bold text-white font-display mt-1 block">
              Garantía OE
            </span>
            <p className="text-slate-400 text-[10px] mt-2 leading-relaxed">
              Respaldo total de la montura y fórmula oftálmica por 1 mes.
            </p>
            <div className="mt-4 flex gap-1 justify-center text-[10px] font-mono text-teal-400 font-bold bg-slate-950/80 border border-slate-800/80 rounded-full px-3 py-1">
              <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
              <span>MARCAS IMPORTADAS</span>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
