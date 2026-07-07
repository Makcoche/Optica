import React, { useState } from "react";
import { Eye, Layers3, Smartphone, Laptop, Sparkles, CheckCircle2 } from "lucide-react";

interface HomepageSection {
  id: string;
  name: string;
  uxRationale: string;
  uiRationale: string;
  wireframeTitle: string;
  hifiTitle: string;
  hifiSub: string;
  bgClassHifi: string;
}

export default function HomepageWireframe() {
  const [isHifiMode, setIsHifiMode] = useState<boolean>(true);
  const [selectedSectionId, setSelectedSectionId] = useState<string>("hero");

  const sections: HomepageSection[] = [
    {
      id: "hero",
      name: "1. Sección Hero (Primer Impacto)",
      uxRationale: "Atención inmediata en menos de 2.5 segundos. Título persuasivo emparejado con imagen humana premium y botón CTA visible sin hacer scroll.",
      uiRationale: "Uso de tipografía de gran contraste 'Outfit'. Botón de reserva con color de acento Teal que resalta en fondo oscuro.",
      wireframeTitle: "[ IMAGEN MACRO: PACIENTE CON MONTURA DE MARCA ORIGINAL ]",
      hifiTitle: "Tu Visión Merece la Máxima Precisión y Estilo",
      hifiSub: "Exámenes computarizados completos de optometría en Apartadó y monturas importadas exclusivas para cuidar tu salud visual con elegancia.",
      bgClassHifi: "bg-brand-dark text-white border-slate-900",
    },
    {
      id: "intents",
      name: "2. Tarjetas de Intención Rápida",
      uxRationale: "Enrutamiento cognitivo rápido. Divide a los pacientes de acuerdo a lo que buscan, reduciendo clics innecesarios y guiándolos al agendador.",
      uiRationale: "Tarjetas minimalistas de fondo blanco con sutiles sombras grises y bordes redondeados limpios.",
      wireframeTitle: "[ TRES TARJETAS: 1. AGENDA CITA  |  2. VER CATÁLOGO  |  3. UBICACIÓN ]",
      hifiTitle: "Acceso Directo a lo que Necesitas",
      hifiSub: "Reserva tu examen en 30 segundos, explora nuestra galería de monturas o visítanos en nuestro local físico.",
      bgClassHifi: "bg-white text-slate-800 border-slate-200",
    },
    {
      id: "brands",
      name: "3. Galería de Marcas y Colecciones",
      uxRationale: "Uso de la prueba social de autoridad. Asociar a Óptica Escorcia con marcas de lujo mundial como Ray-Ban o Carrera genera confianza instantánea.",
      uiRationale: "Logotipos en escala de grises con opacidad reducida, que cobran color al pasar el cursor (Hover transition).",
      wireframeTitle: "[ MARQUESINA CON LOGOS EN ESCALA DE GRISES DE MARCAS PREMIUM ]",
      hifiTitle: "Marcas Originales y Diseños de Vanguardia",
      hifiSub: "Distribuidores autorizados de Ray-Ban, Carrera, Oakley, Carrera y colecciones de acetato italiano de alta durabilidad.",
      bgClassHifi: "bg-slate-50 text-slate-800 border-slate-100",
    },
    {
      id: "testimonials",
      name: "4. Testimonios y Calificaciones Locales",
      uxRationale: "Uso de la prueba social local (Efecto Manada). Los comentarios de vecinos de Apartadó y Urabá validan la excelencia médica de la óptica.",
      uiRationale: "Estrellas doradas utilizando el color de acento Oro Arena (#D4AF37) y tarjetas individuales estilo Grid.",
      wireframeTitle: "[ MÓDULO DE TESTIMONIOS: 5 ESTRELLAS VERIFICADAS DE GOOGLE MAPS ]",
      hifiTitle: "La Confianza de Nuestros Pacientes en Urabá",
      hifiSub: "Calificación de 4.9/5 estrellas en Google Business Profile respaldada por más de 300 consultas médicas visuales exitosas.",
      bgClassHifi: "bg-white text-slate-800 border-slate-200",
    },
    {
      id: "cta",
      name: "5. Llamado a la Acción de Cierre (CTA Banner)",
      uxRationale: "Cierre cognitivo persuasivo. Un último empujón amigable para capturar a los usuarios que hicieron scroll hasta el final.",
      uiRationale: "Fondo degradado azul oscuro profundo y oro, que transmite profesionalismo e impulsa a dar clic.",
      wireframeTitle: "[ BANNER AZUL OSCURO CON BOTÓN LLAMATIVO DE RESERVA ]",
      hifiTitle: "¿Cuándo fue tu último examen visual?",
      hifiSub: "No dejes tu salud visual para mañana. Agenda hoy mismo tu consulta de optometría computarizada en Apartadó.",
      bgClassHifi: "bg-teal-950 text-white border-teal-900",
    }
  ];

  const selectedSection = sections.find((s) => s.id === selectedSectionId) || sections[0];

  return (
    <div className="my-8 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-900 font-sans tracking-tight">
            Simulador de Estructura de la Página de Inicio (Home Page)
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            Alterne entre el esquema estructural de Wireframe y el Diseño de Alta Fidelidad para comprender la disposición de cada sección.
          </p>
        </div>

        {/* Mode Toggles */}
        <div className="flex bg-slate-100 p-1 rounded-xl max-w-fit border border-slate-200">
          <button
            onClick={() => setIsHifiMode(false)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              !isHifiMode
                ? "bg-white text-slate-950 shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Layers3 className="w-3.5 h-3.5" />
            <span>Wireframe UX</span>
          </button>
          <button
            onClick={() => setIsHifiMode(true)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              isHifiMode
                ? "bg-brand-dark text-white shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Diseño UI</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Mockup Screen column */}
        <div className="lg:col-span-7 bg-slate-900 rounded-2xl p-4 border-4 border-slate-800 shadow-xl flex flex-col gap-3 max-h-[500px] overflow-y-auto custom-scrollbar">
          {/* Header Mock */}
          <div className="flex justify-between items-center bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/30 text-[10px] text-slate-300 font-mono">
            <span className="font-bold">👓 Óptica Escorcia</span>
            <div className="flex gap-2">
              <span>Nosotros</span>
              <span>Catálogo</span>
              <span className="text-teal-400 font-bold">📅 Reservar</span>
            </div>
          </div>

          {/* Interactive Sections List */}
          {sections.map((sec) => {
            const isSelected = selectedSectionId === sec.id;

            return (
              <button
                key={sec.id}
                onClick={() => setSelectedSectionId(sec.id)}
                className={`w-full text-left rounded-xl border transition-all duration-200 overflow-hidden ${
                  isSelected ? "ring-2 ring-teal-500 ring-offset-2 ring-offset-slate-900" : ""
                }`}
              >
                {/* HIFI MODE VIEW */}
                {isHifiMode ? (
                  <div className={`p-4 ${sec.bgClassHifi} transition-all`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[9px] font-bold tracking-wider uppercase opacity-60 font-mono">
                        {sec.name}
                      </span>
                      {isSelected && (
                        <span className="text-[9px] font-bold bg-teal-500/20 text-teal-400 px-1.5 py-0.5 rounded">
                          Seleccionado
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-extrabold font-sans leading-snug truncate">
                      {sec.hifiTitle}
                    </h4>
                    <p className="text-[10px] opacity-70 mt-1 leading-relaxed line-clamp-2">
                      {sec.hifiSub}
                    </p>
                  </div>
                ) : (
                  /* WIREFRAME MODE VIEW */
                  <div className="p-4 bg-white text-slate-900 border-2 border-dashed border-slate-300 hover:border-slate-400 transition-all text-center">
                    <div className="flex justify-between items-start mb-1 text-left">
                      <span className="text-[9px] font-bold font-mono text-slate-400">
                        {sec.name}
                      </span>
                      {isSelected && (
                        <span className="text-[9px] font-bold bg-brand-dark text-white px-1.5 py-0.5 rounded">
                          Foco UX
                        </span>
                      )}
                    </div>
                    <div className="py-2.5">
                      <span className="text-xs font-mono font-semibold block text-slate-700">
                        {sec.wireframeTitle}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono block mt-1">
                        [ ZONA DE CONVERSIÓN CRÍTICA ]
                      </span>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Strategic Details panel */}
        <div className="lg:col-span-5 bg-slate-50 rounded-xl p-5 border border-slate-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs px-2 py-0.5 rounded bg-brand-dark text-white font-semibold uppercase tracking-wider font-mono">
                Sección Activa
              </span>
              <span className="text-slate-400 text-xs font-mono">ID: {selectedSection.id}</span>
            </div>

            <h4 className="text-base font-bold text-slate-950 font-sans tracking-tight mb-4">
              {selectedSection.name}
            </h4>

            {/* UX Rationale */}
            <div className="mb-4">
              <h5 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                Justificación de Experiencia (UX)
              </h5>
              <p className="text-slate-700 text-xs leading-relaxed bg-white p-3 rounded-lg border border-slate-200/40 font-sans shadow-2xs">
                {selectedSection.uxRationale}
              </p>
            </div>

            {/* UI Rationale */}
            <div>
              <h5 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                Decisión de Interfaz de Alta Gama (UI)
              </h5>
              <p className="text-slate-600 text-xs leading-relaxed bg-white p-3 rounded-lg border border-slate-200/40 font-sans shadow-2xs">
                {selectedSection.uiRationale}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-slate-200/50 text-[10px] text-slate-400 italic text-right flex items-center justify-between">
            <span>Responsive Design adaptado a móvil.</span>
            <span>Sinergia S.A.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
