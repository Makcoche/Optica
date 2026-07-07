import React, { useState } from "react";
import { Sparkles, ArrowRight, RotateCcw, CheckCircle2, Glasses, User, Award, HelpCircle } from "lucide-react";

interface RecommendedFrame {
  id: string;
  brand: string;
  name: string;
  shape: string;
  reason: string;
  price: string;
}

export default function StyleFinderQuiz({ onSelectFrame }: { onSelectFrame: (id: string) => void }) {
  const [step, setStep] = useState<number>(1);
  const [faceShape, setFaceShape] = useState<string>("");
  const [primaryUsage, setPrimaryUsage] = useState<string>("");
  const [materialPref, setMaterialPref] = useState<string>("");

  const handleReset = () => {
    setStep(1);
    setFaceShape("");
    setPrimaryUsage("");
    setMaterialPref("");
  };

  // Get recommendations based on answers
  const getRecommendation = (): RecommendedFrame => {
    if (faceShape === "Redondo") {
      return {
        id: "rayban-wayfarer",
        brand: "Ray-Ban",
        name: "Classic Wayfarer Black",
        shape: "Cuadrado",
        price: "$549,000 COP",
        reason: "Tu rostro redondo se beneficia enormemente de monturas angulares y cuadradas. La geometría robusta del Wayfarer crea un contraste estructural que define tus pómulos y estiliza visualmente tus facciones."
      };
    } else if (faceShape === "Cuadrado") {
      return {
        id: "vogue-round",
        brand: "Vogue Eyewear",
        name: "Round Chic Metallic",
        shape: "Redondo",
        price: "$420,000 COP",
        reason: "Para rostros de facciones cuadradas o mandíbula marcada, las siluetas circulares y ovaladas son ideales. El modelo circular suaviza la dureza angular del rostro, aportando equilibrio estético, ligereza y un look intelectual de vanguardia."
      };
    } else if (faceShape === "Ovalado") {
      return {
        id: "ch-cateye",
        brand: "Carolina Herrera",
        name: "CH Elegant Tortoise",
        shape: "Cat-Eye",
        price: "$620,000 COP",
        reason: "¡Tienes el rostro ideal! Los rostros ovalados son los más versátiles y armonizan con casi cualquier montura. Te recomendamos la silueta Cat-Eye por su sofisticación: realza el contorno de tus cejas y añade un toque de lujo atemporal."
      };
    } else {
      // Default or Heart shape
      return {
        id: "oakley-holbrook",
        brand: "Oakley",
        name: "Holbrook Titanium Lite",
        shape: "Cuadrado",
        price: "$680,000 COP",
        reason: "Las monturas rectangulares ligeras y con perfil superior marcado ayudan a balancear la frente ancha y el mentón fino. El Holbrook en Titanio de grado aeronáutico te brinda el balance perfecto de peso y estructura simétrica."
      };
    }
  };

  const recommendation = getRecommendation();

  return (
    <div className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] text-white rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-800 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
          <span className="text-[10px] font-mono font-bold tracking-widest text-teal-400 uppercase">
            ASESOR DE IMAGEN VIRTUAL
          </span>
        </div>

        {/* STEP 1: FACE SHAPE */}
        {step === 1 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-1">
              <h4 className="text-xl font-bold font-display tracking-tight text-white">
                ¿Cuál es la forma de tu rostro?
              </h4>
              <p className="text-slate-400 text-xs">
                La geometría de tu cara determina qué siluetas de gafas lograrán un equilibrio simétrico perfecto.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {[
                { id: "Redondo", label: "Redondo", desc: "Mejillas llenas, frente y mentón suaves", shape: "w-12 h-12 rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center text-xs" },
                { id: "Cuadrado", label: "Cuadrado", desc: "Mandíbula marcada, frente y pómulos alineados", shape: "w-12 h-12 rounded-md border border-slate-700 bg-slate-800 flex items-center justify-center text-xs" },
                { id: "Ovalado", label: "Ovalado", desc: "Facciones balanceadas, cara más alta que ancha", shape: "w-10 h-14 rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center text-xs" },
                { id: "Corazon", label: "Corazón / Triángulo", desc: "Frente ancha y mentón angosto y fino", shape: "w-12 h-12 rotate-45 border border-slate-700 bg-slate-800 flex items-center justify-center text-xs" }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setFaceShape(opt.id);
                    setStep(2);
                  }}
                  className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 text-center flex flex-col items-center justify-between space-y-3 cursor-pointer transition-all hover:scale-[1.02] h-48 group"
                >
                  <div className="flex-1 flex items-center justify-center">
                    <div className={`${opt.shape} group-hover:border-teal-400 group-hover:bg-slate-700/50 transition-colors`}>
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{opt.label.slice(0,3)}</span>
                    </div>
                  </div>
                  <div>
                    <span className="font-bold text-xs block text-white">{opt.label}</span>
                    <span className="text-[9px] text-slate-400 block mt-1 leading-tight">{opt.desc}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: USAGE PATH */}
        {step === 2 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-1">
              <h4 className="text-xl font-bold font-display tracking-tight text-white">
                ¿Para qué usarás tus gafas principalmente?
              </h4>
              <p className="text-slate-400 text-xs">
                Esto define los filtros, tratamientos de lentes y peso de montura que se adaptan a tu estilo de vida.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                { id: "Pantallas", label: "Teletrabajo y Pantallas Digitales", desc: "Trabajo prolongado frente a computador, fatiga visual digital, sequedad o dolores de cabeza diarios." },
                { id: "Sol", label: "Deporte y Actividades al Aire Libre", desc: "Protección contra los rayos UV y el encandilamiento del sol brillante de Apartadó." },
                { id: "Moda", label: "Estilo, Identidad y Uso Diario", desc: "Aportar elegancia, lujo y destacar tu estilo en tus reuniones profesionales y sociales." },
                { id: "Lectura", label: "Lectura, Estudio o Conducir de Noche", desc: "Claridad en diferentes distancias y mitigación de reflejos de luces vehiculares molestas." }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setPrimaryUsage(opt.id);
                    setStep(3);
                  }}
                  className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 text-left flex flex-col justify-between space-y-2 cursor-pointer transition-all hover:scale-[1.01] group min-h-[100px]"
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="font-bold text-xs text-white group-hover:text-teal-400 transition-colors">{opt.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-teal-400 transition-colors" />
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{opt.desc}</p>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep(1)}
              className="text-[10px] font-mono text-slate-400 hover:text-white uppercase tracking-widest block pt-2"
            >
              ← Volver a paso 1
            </button>
          </div>
        )}

        {/* STEP 3: MATERIAL PREFERENCE */}
        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <div className="space-y-1">
              <h4 className="text-xl font-bold font-display tracking-tight text-white">
                ¿Qué material y sensación prefieres?
              </h4>
              <p className="text-slate-400 text-xs">
                El material influye en la flexibilidad, robustez, ligereza del ajuste y peso sobre el tabique nasal.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {[
                { id: "Acetato", label: "Acetato Italiano", desc: "Grosor elegante, colores vivos, alta durabilidad y solidez." },
                { id: "Titanio", label: "Titanio Puro", desc: "Ultra-ligero, hipoalergénico, flexible y de alta tecnología aeronáutica." },
                { id: "Metal", label: "Metal Satinado", desc: "Fino, minimalista, perfil clásico y sutil elegancia estructural." }
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    setMaterialPref(opt.id);
                    setStep(4);
                  }}
                  className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 text-center flex flex-col items-center justify-between space-y-2 cursor-pointer transition-all hover:scale-[1.02] group h-36"
                >
                  <span className="font-bold text-xs text-white group-hover:text-teal-400 transition-colors mt-2">{opt.label}</span>
                  <p className="text-[9px] text-slate-400 leading-snug">{opt.desc}</p>
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep(2)}
              className="text-[10px] font-mono text-slate-400 hover:text-white uppercase tracking-widest block pt-2"
            >
              ← Volver a paso 2
            </button>
          </div>
        )}

        {/* STEP 4: RECOMMENDATION RESULT */}
        {step === 4 && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-slate-800 pb-4">
              <span className="bg-[#d97706] text-slate-950 text-[9px] px-2.5 py-0.5 rounded font-extrabold uppercase font-mono tracking-wider">
                DIAGNÓSTICO ESTÉTICO LISTO
              </span>
              <h4 className="text-2xl font-extrabold font-display leading-tight text-white mt-2">
                Tu Montura Perfecta es la <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-amber-300">{recommendation.brand} {recommendation.name}</span>
              </h4>
              <p className="text-slate-400 text-xs mt-1">
                Análisis basado en la morfología de tu rostro ({faceShape}), uso recomendado ({primaryUsage}) y material preferido ({materialPref}).
              </p>
            </div>

            {/* Visual recommendation card details */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-950/60 border border-slate-800 p-5 rounded-2xl">
              {/* Glasses SVG graphic */}
              <div className="md:col-span-4 bg-slate-900 rounded-xl border border-slate-800/80 p-4 flex flex-col justify-center items-center">
                <Glasses className="w-12 h-12 text-teal-400 mb-2 animate-bounce" />
                <span className="text-[8px] font-mono text-slate-400 uppercase">MARCA OFICIAL</span>
                <strong className="text-xs text-amber-400 font-extrabold tracking-widest uppercase mt-0.5">{recommendation.brand}</strong>
                <span className="text-[10px] font-mono text-slate-300 font-semibold mt-1">{recommendation.price}</span>
              </div>

              {/* Explanatory text */}
              <div className="md:col-span-8 flex flex-col justify-between space-y-3">
                <div>
                  <h5 className="font-bold text-xs text-teal-300 uppercase tracking-wide flex items-center gap-1.5 font-sans">
                    <CheckCircle2 className="w-4 h-4 text-teal-400" />
                    <span>¿Por qué armoniza contigo?</span>
                  </h5>
                  <p className="text-slate-300 text-[11px] leading-relaxed mt-1.5">
                    {recommendation.reason}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 text-[9px] font-mono uppercase font-bold text-slate-400">
                  <span className="bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">Geometría: {recommendation.shape}</span>
                  <span className="bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">Filtro Sugerido: Blue-Cut digital</span>
                </div>
              </div>
            </div>

            {/* Actions for recommendation */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  onSelectFrame(recommendation.id);
                }}
                className="bg-[#0f766e] hover:bg-[#0d5e58] text-white text-[11px] font-bold uppercase tracking-wider px-5 py-3 rounded-xl transition-all shadow-md inline-flex items-center gap-2 cursor-pointer border border-teal-500/20"
              >
                <Glasses className="w-4 h-4 text-amber-300" />
                <span>Pruébatela en Tiempo Real</span>
              </button>

              <button
                onClick={handleReset}
                className="bg-transparent hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-white text-[10px] font-bold uppercase tracking-wider px-4 py-3 rounded-xl transition-all inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar Test</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
