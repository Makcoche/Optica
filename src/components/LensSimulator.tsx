import React, { useState } from "react";
import { Sliders, Sun, Monitor, Moon, Check, Sparkles, HelpCircle } from "lucide-react";

export default function LensSimulator() {
  const [activeLens, setActiveLens] = useState<"bluecut" | "polarized" | "antireflective">("bluecut");
  const [sliderVal, setSliderVal] = useState<number>(50);
  const [antireflectiveActive, setAntireflectiveActive] = useState<boolean>(false);

  return (
    <div className="bg-white border border-slate-200/90 rounded-3xl p-6 md:p-8 shadow-xl max-w-4xl mx-auto space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 bg-teal-50 border border-teal-100 text-teal-800 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-teal-600 animate-pulse" />
          <span>Laboratorio de Simulación de Lentes</span>
        </div>
        <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 font-sans tracking-tight">
          Simulador Óptico de Tecnología de Lentes
        </h3>
        <p className="text-slate-500 text-xs">
          Experimenta de manera interactiva cómo actúan nuestros filtros de última tecnología sobre tus ojos en escenarios de la vida real.
        </p>
      </div>

      {/* Selector de tipo de lentes */}
      <div className="grid grid-cols-3 gap-2 bg-slate-100/80 p-1 rounded-2xl border border-slate-200 max-w-xl mx-auto">
        {[
          { id: "bluecut", label: "Filtro Blue-Cut", subtitle: "Computador / Pantallas", icon: Monitor },
          { id: "polarized", label: "Polarizado Pro", subtitle: "Sol / Reflejos / Glare", icon: Sun },
          { id: "antireflective", label: "Antirreflejo Digital", subtitle: "Conducción Nocturna", icon: Moon }
        ].map((lens) => {
          const IconComp = lens.icon;
          const isActive = activeLens === lens.id;
          return (
            <button
              key={lens.id}
              onClick={() => {
                setActiveLens(lens.id as any);
                setSliderVal(50);
              }}
              className={`flex flex-col items-center justify-center py-2.5 px-2 rounded-xl transition-all cursor-pointer text-center ${
                isActive
                  ? "bg-[#0f766e] text-white shadow-md"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/40"
              }`}
            >
              <IconComp className={`w-4 h-4 mb-1 ${isActive ? "text-amber-300 animate-pulse" : "text-[#0f766e]"}`} />
              <span className="text-[11px] font-bold block leading-tight">{lens.label}</span>
              <span className={`text-[8px] block opacity-85 ${isActive ? "text-teal-100" : "text-slate-400"}`}>{lens.subtitle}</span>
            </button>
          );
        })}
      </div>

      {/* Contenedor interactivo según el lente seleccionado */}
      <div className="border border-slate-200/60 rounded-2xl overflow-hidden bg-slate-950 relative">
        
        {/* LENTE 1: BLUE-CUT */}
        {activeLens === "bluecut" && (
          <div className="flex flex-col md:flex-row h-[320px] md:h-[350px]">
            {/* Lado Izquierdo: Pantalla Emisora */}
            <div className="flex-1 bg-slate-900 p-6 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-radial-gradient from-cyan-500/20 to-transparent pointer-events-none" />
              <div>
                <span className="bg-cyan-500/10 border border-cyan-400/20 text-cyan-300 text-[8px] font-mono px-2 py-0.5 rounded font-bold uppercase">
                  PANTALLA LED EMISORA
                </span>
                <h4 className="text-white text-xs font-bold mt-1.5 font-sans">Luz Azul Nociva (380-450nm)</h4>
                <p className="text-slate-400 text-[10px] leading-relaxed mt-1">
                  Los dispositivos digitales emiten picos de luz azul-violeta que agotan la retina y causan cansancio.
                </p>
              </div>

              {/* Emisión Visual de Rayos */}
              <div className="flex-1 flex items-center justify-center relative py-4">
                <div className="w-16 h-16 rounded-full bg-cyan-400/30 blur-xl animate-pulse" />
                {/* Rayos de Luz Azul saliendo hacia la derecha */}
                <div className="absolute left-[50%] right-0 h-10 bg-gradient-to-r from-cyan-400/50 to-teal-400/10 rounded-full animate-pulse flex items-center justify-around">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-200 animate-ping" />
                  <div className="w-1 h-1 rounded-full bg-cyan-200 animate-ping delay-75" />
                  <div className="w-2 h-2 rounded-full bg-cyan-200 animate-ping delay-150" />
                </div>
                <div className="text-cyan-400 text-[10px] font-mono font-bold animate-bounce bg-cyan-950/80 border border-cyan-800/40 px-2.5 py-1 rounded-lg">
                  ⚡ 450nm ALTA ENERGÍA
                </div>
              </div>

              <div className="text-[10px] text-slate-500">
                Mueve el deslizador para interponer el Lente Blue-Cut
              </div>
            </div>

            {/* Lado Derecho: Receptor Ocular / Simulación */}
            <div className="flex-1 bg-slate-950 p-6 flex flex-col justify-between relative border-t md:border-t-0 md:border-l border-slate-800">
              {/* Lente Filtro Azul Interpuesto */}
              <div 
                className="absolute left-0 top-0 bottom-0 bg-amber-500/15 border-l border-amber-400/40 backdrop-blur-xs transition-all duration-75 flex flex-col justify-center items-center overflow-hidden"
                style={{ width: `${sliderVal}%` }}
              >
                <div className="text-amber-300 font-mono text-[9px] font-bold uppercase rotate-90 tracking-widest absolute right-1">
                  FILTRO OPTICO PROTECTOR
                </div>
                {/* Rayos filtrados, se vuelven amarillos y suaves */}
                <div className="w-20 h-2 flex items-center justify-around opacity-60">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                </div>
              </div>

              <div className="z-10 flex justify-between items-start">
                <span className="bg-amber-500/10 border border-amber-500/20 text-amber-300 text-[8px] font-mono px-2 py-0.5 rounded font-bold uppercase">
                  EFECTO EN LA RETINA
                </span>
                <span className="text-[10px] font-mono text-slate-400">Protección: {sliderVal}%</span>
              </div>

              {/* Ojo animado */}
              <div className="flex-grow flex flex-col items-center justify-center space-y-2 py-6 relative z-10">
                <div className="w-20 h-10 border-2 border-slate-700 rounded-full flex items-center justify-center bg-slate-900 relative overflow-hidden transition-all duration-300">
                  {/* Iris */}
                  <div className={`w-8 h-8 rounded-full border border-slate-800 flex items-center justify-center transition-all ${sliderVal > 40 ? "bg-teal-700" : "bg-red-900/80 animate-pulse"}`}>
                    {/* Pupila */}
                    <div className="w-3.5 h-3.5 rounded-full bg-black flex items-center justify-center">
                      <div className="w-1 h-1 rounded-full bg-white absolute top-1 left-1" />
                    </div>
                  </div>
                  {/* Capilar irritado si no hay filtro */}
                  {sliderVal < 40 && (
                    <div className="absolute inset-0 bg-red-500/10 pointer-events-none flex items-center justify-around">
                      <span className="text-red-500 text-[6px] font-bold animate-pulse">⚡ IRRITACIÓN</span>
                    </div>
                  )}
                </div>
                <div className="text-center">
                  <strong className={`text-xs font-bold block ${sliderVal > 40 ? "text-teal-400" : "text-red-400"}`}>
                    {sliderVal > 40 ? "Estrés Ocular Mitigado" : "Sufriendo Fatiga Digital"}
                  </strong>
                  <span className="text-[9px] text-slate-400 block mt-0.5">
                    {sliderVal > 40 ? "Filtro bloquea la luz azul nociva." : "Luz azul penetra directamente a la mácula."}
                  </span>
                </div>
              </div>

              {/* Slider Input */}
              <div className="z-10 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                <div className="flex justify-between text-[9px] font-mono text-slate-400 mb-1">
                  <span>Sin Protección</span>
                  <span>Protección Completa</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderVal}
                  onChange={(e) => setSliderVal(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#0f766e]"
                />
              </div>
            </div>
          </div>
        )}

        {/* LENTE 2: POLARIZED */}
        {activeLens === "polarized" && (
          <div className="relative h-[320px] md:h-[350px]">
            {/* Base Image: Glare Scene of Urabá (beach reflection or sunny road) */}
            <div className="absolute inset-0 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200&h=600" 
                alt="Mar de Urabá con reflejo solar" 
                className="w-full h-full object-cover filter brightness-110 contrast-125"
                referrerPolicy="no-referrer"
              />
              {/* Harsh Glare Simulation (White overlay with heavy linear gradient glare) */}
              <div 
                className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/80 to-white/40 mix-blend-overlay pointer-events-none"
                style={{ clipPath: `polygon(${sliderVal}% 0, 100% 0, 100% 100%, ${sliderVal}% 100%)` }}
              />
              {/* Additional glare spots */}
              <div 
                className="absolute top-1/4 right-1/4 w-32 h-32 rounded-full bg-white blur-xl pointer-events-none animate-pulse"
                style={{ opacity: sliderVal < 60 ? 0.8 : 0 }}
              />
            </div>

            {/* Polarized Lens Filter Layer (Darker, rich in contrast, showing clear details) */}
            <div 
              className="absolute left-0 top-0 bottom-0 overflow-hidden border-r-2 border-amber-400/80 shadow-2xl transition-all duration-75 bg-slate-900/20"
              style={{ width: `${sliderVal}%` }}
            >
              <div className="w-[800px] h-full relative">
                <img 
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200&h=600" 
                  alt="Urabá con filtro polarizado" 
                  className="absolute inset-0 w-full h-full object-cover filter saturate-125 brightness-95"
                  style={{ width: "100%", height: "100%" }}
                  referrerPolicy="no-referrer"
                />
                {/* Hidden item revealed only when polarized filter covers it */}
                <div className="absolute left-[15%] top-1/3 bg-[#0f172a]/95 text-white p-2.5 rounded-xl border border-teal-500/30 text-[10px] font-sans shadow-lg max-w-[160px] animate-fade-in">
                  <span className="text-amber-400 font-bold block uppercase font-mono text-[8px] tracking-widest mb-1">REVELACIÓN DE CONTRASTE</span>
                  <p className="font-semibold text-slate-100">Bote a 500m del muelle de Turbo.</p>
                  <p className="text-[8px] text-slate-400 mt-0.5">Invisible sin filtro polarizado debido al reflejo del agua.</p>
                </div>
              </div>
            </div>

            {/* Labels overlay */}
            <div className="absolute top-4 left-4 bg-black/85 text-white border border-slate-700/50 p-2.5 rounded-xl text-[10px] font-sans max-w-[180px] z-20">
              <span className="font-extrabold text-teal-400 uppercase tracking-widest block font-mono text-[8px]">REDUCCIÓN DE REFLEJOS</span>
              <p className="mt-1 text-slate-300">Arrastra el lente para ver cómo eliminamos el encandilamiento en el Golfo de Urabá.</p>
            </div>

            <div className="absolute top-4 right-4 bg-red-600 text-white font-mono text-[9px] font-bold px-2.5 py-1 rounded-full z-20 animate-pulse uppercase">
              Brillo Encandilante Sin Filtro ☀️
            </div>

            {/* Bottom Slider Control bar */}
            <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md border border-slate-700/60 p-3 rounded-2xl flex items-center justify-between gap-4 z-20">
              <span className="text-[10px] text-slate-300 font-mono hidden md:inline">Sin Filtro (Derecha)</span>
              <div className="flex-1 flex items-center gap-2">
                <span className="text-[9px] text-slate-400 font-bold uppercase font-mono">Simular Filtro:</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderVal}
                  onChange={(e) => setSliderVal(parseInt(e.target.value))}
                  className="flex-grow h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>
              <span className="text-[10px] text-amber-400 font-bold font-mono">Polarizado: {sliderVal}%</span>
            </div>
          </div>
        )}

        {/* LENTE 3: ANTI-REFLECTIVE */}
        {activeLens === "antireflective" && (
          <div className="relative h-[320px] md:h-[350px] bg-[#020617] overflow-hidden">
            {/* Night Road Scene */}
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=1200&h=600" 
                alt="Carretera de noche" 
                className="w-full h-full object-cover filter brightness-50"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Simulated Headlight Flare Rays (With halos and massive starburst glare) */}
            <div className="absolute left-[40%] top-[45%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              {antireflectiveActive ? (
                /* Crisp, small headlights with AR technology */
                <div className="relative">
                  <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_15px_#fff]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-200 shadow-[0_0_10px_#f59e0b]" />
                </div>
              ) : (
                /* Blinding Starburst Halos without AR */
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-white/40 blur-md animate-pulse" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-gradient-radial from-white to-transparent opacity-90" />
                  {/* Rays */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-1 bg-white/60 blur-xs rotate-12" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-1 bg-white/60 blur-xs -rotate-45" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-48 bg-white/60 blur-xs" />
                  <span className="absolute -top-12 -left-8 bg-red-600 text-white font-mono text-[8px] font-bold px-2 py-0.5 rounded uppercase tracking-wider animate-bounce">
                    Halos Blinding ⚡
                  </span>
                </div>
              )}
            </div>

            <div className="absolute right-[30%] top-[40%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              {antireflectiveActive ? (
                <div className="relative">
                  <div className="w-4 h-4 rounded-full bg-white shadow-[0_0_15px_#fff]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-200 shadow-[0_0_10px_#f59e0b]" />
                </div>
              ) : (
                <div className="relative">
                  <div className="w-14 h-14 rounded-full bg-white/40 blur-md animate-pulse" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-gradient-radial from-white to-transparent opacity-90" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-1 bg-white/60 blur-xs -rotate-12" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-1 bg-white/60 blur-xs rotate-30" />
                </div>
              )}
            </div>

            {/* Info and stats comparison overlay */}
            <div className="absolute top-4 left-4 bg-black/85 text-white border border-slate-700/50 p-2.5 rounded-xl text-[10px] font-sans max-w-[200px] z-20">
              <span className="font-extrabold text-teal-400 uppercase tracking-widest block font-mono text-[8px]">ANTIDESTELLO DE CONDUCCIÓN</span>
              <p className="mt-1 text-slate-300">
                Los reflejos nocturnos de faros vehiculares fatigan la vista y nublan el asfalto. El tratamiento antirreflejo elimina los anillos de difracción.
              </p>
            </div>

            {/* Interactive Toggle Switch */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md border border-slate-700/60 p-4 rounded-2xl flex flex-col items-center space-y-2 z-20 w-[90%] max-w-sm">
              <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider font-sans">
                Tratamiento Antirreflejo Multicapa
              </span>
              <div className="flex items-center gap-3 w-full justify-center">
                <span className={`text-[10px] font-bold ${!antireflectiveActive ? "text-red-400" : "text-slate-400"}`}>SIN FILTRO</span>
                
                {/* Custom Toggle Switch */}
                <button
                  onClick={() => setAntireflectiveActive(!antireflectiveActive)}
                  className={`w-14 h-7 rounded-full transition-all duration-300 flex items-center p-1 cursor-pointer ${
                    antireflectiveActive ? "bg-[#0f766e]" : "bg-slate-700"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
                    antireflectiveActive ? "translate-x-7" : ""
                  }`} />
                </button>

                <span className={`text-[10px] font-bold ${antireflectiveActive ? "text-teal-400" : "text-slate-400"}`}>CON AR FILTER</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Clinical Info Footer */}
      <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-teal-50 border border-teal-100 flex items-center justify-center text-[#0f766e] flex-shrink-0">
            <HelpCircle className="w-5 h-5 text-[#0f766e]" />
          </div>
          <div>
            <strong className="text-slate-900 block font-semibold">¿Por qué es importante?</strong>
            <p className="text-slate-500 text-[11px] leading-snug">
              Nuestras lunas oftálmicas incorporan estas tres tecnologías según tu receta clínica. Mejora el confort visual al computador, manejando o bajo el sol de Apartadó.
            </p>
          </div>
        </div>

        <div className="flex gap-2 flex-shrink-0 w-full md:w-auto">
          <button
            onClick={() => {
              const el = document.getElementById("schedule-appointment-submit-btn") || document.querySelector("[role='navigation']");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="w-full md:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold text-[10px] uppercase tracking-wider py-2.5 px-4 rounded-xl cursor-pointer"
          >
            Quiero mi examen de control
          </button>
        </div>
      </div>
    </div>
  );
}
