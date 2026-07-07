import React, { useState } from "react";
import { AlertTriangle, CheckCircle, Clock3, Eye, HelpCircle, Shield, Sparkles } from "lucide-react";

interface Question {
  id: number;
  text: string;
  points: number;
}

const QUESTIONS: Question[] = [
  { id: 1, text: "¿Sufres de sequedad, ardor o enrojecimiento ocular frecuente durante o al finalizar tus horas de pantallas?", points: 15 },
  { id: 2, text: "¿Presentas dolores de cabeza recurrentes en la zona frontal o detrás de los ojos al teletrabajar o estudiar?", points: 20 },
  { id: 3, text: "¿Sientes visión borrosa temporal al mirar de lejos inmediatamente después de usar tu celular o computador?", points: 15 },
  { id: 4, text: "¿Tienes dificultad frecuente para enfocar textos pequeños o sientes cansancio al cambiar tu enfoque de cerca a lejos?", points: 15 },
  { id: 5, text: "¿Presentas sensibilidad molesta ante las luces brillantes del entorno o el reflejo directo de la luz en pantallas?", points: 15 },
  { id: 6, text: "¿Sufres de dolor o rigidez muscular en el cuello, hombros o espalda alta mientras estás sentado frente al monitor?", points: 20 }
];

export default function EyeStrainTest({ onGoToBooking }: { onGoToBooking: () => void }) {
  const [checkedIds, setCheckedIds] = useState<number[]>([]);

  const toggleCheck = (id: number) => {
    if (checkedIds.includes(id)) {
      setCheckedIds(checkedIds.filter((item) => item !== id));
    } else {
      setCheckedIds([...checkedIds, id]);
    }
  };

  const totalScore = checkedIds.reduce((acc, currentId) => {
    const q = QUESTIONS.find((question) => question.id === currentId);
    return acc + (q ? q.points : 0);
  }, 0);

  // Determine severity tier
  const getSeverity = () => {
    if (totalScore === 0) return { label: "Ojos Saludables", desc: "No presentas indicios de fatiga visual digital activa.", color: "text-emerald-600 bg-emerald-50 border-emerald-200", badgeColor: "bg-emerald-500" };
    if (totalScore <= 35) return { label: "Fatiga Ocular Leve", desc: "Primeros indicios de tensión ciliar por pantallas.", color: "text-amber-600 bg-amber-50 border-amber-200", badgeColor: "bg-amber-500" };
    if (totalScore <= 65) return { label: "Fatiga Ocular Moderada", desc: "Saturación oftálmica activa. Requiere pausa visual.", color: "text-orange-600 bg-orange-50 border-orange-200", badgeColor: "bg-orange-500" };
    return { label: "Sindrome de Fatiga Visual Severa", desc: "Riesgo alto de espasmo de acomodación y sequedad severa.", color: "text-red-600 bg-red-50 border-red-200", badgeColor: "bg-red-500" };
  };

  const severity = getSeverity();

  return (
    <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xl max-w-3xl mx-auto space-y-6 text-slate-800">
      
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center text-[#0f766e] flex-shrink-0">
          <Shield className="w-6 h-6 text-[#0f766e]" />
        </div>
        <div>
          <div className="inline-flex items-center gap-1.5 bg-[#0f766e]/10 text-[#0f766e] text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full font-mono mb-1">
            <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" />
            <span>Tamizaje Clínico Preventivo</span>
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 tracking-tight font-sans leading-tight">
            Test de Fatiga Visual Digital (CVS)
          </h3>
          <p className="text-slate-500 text-xs">
            Evalúa la fatiga de tus músculos ciliares y descubre si sufres del Síndrome de Visión de Computador.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Checklist (lg:col-span-7) */}
        <div className="lg:col-span-7 space-y-3">
          <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider block font-mono">
            Marca los síntomas que has sentido en las últimas 2 semanas:
          </span>

          <div className="space-y-2">
            {QUESTIONS.map((q) => {
              const isChecked = checkedIds.includes(q.id);
              return (
                <div
                  key={q.id}
                  onClick={() => toggleCheck(q.id)}
                  className={`p-3 border rounded-xl flex items-start gap-3 cursor-pointer transition-all ${
                    isChecked
                      ? "border-teal-600 bg-teal-50/10 shadow-3xs"
                      : "border-slate-100 hover:border-slate-200 bg-slate-50/50"
                  }`}
                >
                  <div className="mt-0.5">
                    <div className={`w-4.5 h-4.5 rounded border transition-colors flex items-center justify-center ${
                      isChecked ? "bg-teal-700 border-teal-700 text-white" : "border-slate-300 bg-white"
                    }`}>
                      {isChecked && <CheckCircle className="w-3.5 h-3.5 text-white" />}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-700 leading-snug">{q.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Score Gauge & Diagnosis (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 text-center">
            
            {/* Dynamic gauge score dial */}
            <div className="relative inline-flex items-center justify-center">
              {/* Circular track border */}
              <div className="w-24 h-24 rounded-full border-4 border-slate-200 flex flex-col justify-center items-center">
                <span className="text-2xl font-extrabold text-slate-900 font-mono">{totalScore}%</span>
                <span className="text-[8px] uppercase tracking-wider text-slate-400 font-bold">Índice Fatiga</span>
              </div>
            </div>

            {/* Severity text result */}
            <div className={`p-3.5 rounded-xl border text-xs text-left ${severity.color}`}>
              <div className="flex items-center gap-1.5 mb-1">
                <span className={`w-2 h-2 rounded-full ${severity.badgeColor}`} />
                <strong className="font-extrabold text-xs block">{severity.label}</strong>
              </div>
              <p className="text-[10px] leading-relaxed opacity-90">{severity.desc}</p>
            </div>

            {/* Diagnostics and solutions based on checked items */}
            {totalScore > 0 ? (
              <div className="text-left text-[11px] text-slate-600 space-y-2 border-t border-slate-200/50 pt-3">
                <strong className="text-slate-900 font-semibold block">Tratamiento Recomendado:</strong>
                <ul className="space-y-1 leading-normal list-disc pl-3">
                  {totalScore >= 50 && (
                    <li>Lentes oftálmicos con <strong>Filtro Blue-Cut premium</strong> de protección total.</li>
                  )}
                  <li>Uso de recubrimiento <strong>antirreflejo digital</strong> para repeler destellos molestos.</li>
                  <li>Práctica obligatoria de la <strong>Regla de Higiene 20-20-20</strong>.</li>
                  <li>Lágrimas artificiales lubricantes si presentas parpadeo disminuido.</li>
                </ul>
              </div>
            ) : (
              <p className="text-[10px] text-slate-400 leading-relaxed italic">
                Sigue parpadeando con regularidad y usando lentes con filtro azul si trabajas frente a pantallas digitales.
              </p>
            )}

            {/* Direct Booking Link */}
            <button
              onClick={onGoToBooking}
              className="w-full bg-[#0f766e] hover:bg-[#0d5e58] text-white text-[10px] font-bold uppercase tracking-wider py-3 px-4 rounded-xl transition-all shadow-md cursor-pointer border border-teal-500/20"
            >
              Agendar Valoración Presencial
            </button>
          </div>
        </div>
      </div>

      {/* Specialty medical tip */}
      <div className="bg-amber-50 border border-amber-200/30 rounded-2xl p-4 flex gap-3 text-xs">
        <Clock3 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5 animate-pulse" />
        <div>
          <strong className="text-slate-900 block font-bold">Recomendación de la Dra. Luz Marina Gómez:</strong>
          <p className="text-slate-600 text-[11px] leading-relaxed mt-0.5">
            La fatiga visual persistente puede ser indicio de un astigmatismo leve o una hipermetropía no diagnosticada que obliga a tus músculos oculares a contraerse continuamente. Un tamizaje computarizado clínico presencial de optometría resolverá tus molestias.
          </p>
        </div>
      </div>
    </div>
  );
}
