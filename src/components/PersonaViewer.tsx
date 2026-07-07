import React, { useState } from "react";
import { BUYER_PERSONAS } from "../data/proposalData";
import { BuyerPersona } from "../types";
import { ArrowRight, Sparkles, AlertCircle, PhoneCall, Layers, CheckCircle2 } from "lucide-react";

export default function PersonaViewer() {
  const [activePersonaId, setActivePersonaId] = useState(BUYER_PERSONAS[0].id);

  const selectedPersona = BUYER_PERSONAS.find((p) => p.id === activePersonaId) || BUYER_PERSONAS[0];

  // Specific Customer Journey Steps based on the active persona
  const getJourneySteps = (persona: BuyerPersona) => {
    switch (persona.id) {
      case "sofia":
        return [
          { stage: "1. Descubrimiento", action: "Ve anuncio en Instagram de monturas de moda.", touchpoint: "Instagram Ads", pain: "Falta de tiempo para cotizar físicamente.", solution: "Página de aterrizaje optimizada de catálogo con link directo a reservar cita." },
          { stage: "2. Consideración", action: "Visita la web en su celular, filtra por forma de rostro y encuentra 3 monturas.", touchpoint: "Catálogo Web Móvil", pain: "Temor de que el lente sea de mala calidad.", solution: "Explicación clara del filtro azul (Blue-cut) de alta definición." },
          { stage: "3. Conversión", action: "Agenda su cita visual online de optometría computarizada en la web.", touchpoint: "Motor de Agendamiento Web", pain: "Miedo a cancelaciones u olvidos de citas.", solution: "Sincronización automática de agenda y confirmación por WhatsApp en tiempo real." },
          { stage: "4. Servicio", action: "Asiste a la óptica física en Apartadó, se prueba las monturas elegidas y le realizan el examen.", touchpoint: "Óptica Física en Apartadó", pain: "Tiempos de espera largos en sala.", solution: "Rápida atención gracias al agendamiento previo sin colas." },
          { stage: "5. Fidelización", action: "Recibe correo con consejos de salud visual frente a pantallas y su fórmula digital.", touchpoint: "Email Marketing / WhatsApp", pain: "Olvida cuándo debe renovar sus lentes.", solution: "Alerta automatizada de control anual 365 días después." }
        ];
      case "roberto":
        return [
          { stage: "1. Descubrimiento", action: "Su hija busca en Google 'mejor examen visual en Apartadó'.", touchpoint: "Google Maps / Búsqueda", pain: "Desconfianza en ópticas informales de bajo costo.", solution: "Sección destacada de la trayectoria clínica y testimonios locales de confianza." },
          { stage: "2. Consideración", action: "Revisan juntos el sitio web en una tablet. Don Roberto valida el mapa.", touchpoint: "Sección de Contacto y Mapa", pain: "Letras muy pequeñas e interfaces confusas.", solution: "Cumplimiento de accesibilidad WCAG 2.2 con fuentes grandes y alto contraste." },
          { stage: "3. Conversión", action: "Su hija da clic al botón flotante de WhatsApp directo para agendar la cita.", touchpoint: "Botón Flotante WhatsApp", pain: "Miedo de no saber agendar solos.", solution: "Botón siempre visible que redirige al WhatsApp con mensaje pre-redactado." },
          { stage: "4. Servicio", action: "Asiste acompañado a la consulta. Recibe un trato cálido y elige lentes progresivos digitales.", touchpoint: "Consulta de Optometría presencial", pain: "Incomodidad por examen apurado.", solution: "Consulta médica pausada y profesional respaldada por el agendamiento ordenado." },
          { stage: "5. Fidelización", action: "Sinergia envía un mensaje de seguimiento por WhatsApp para verificar su adaptación.", touchpoint: "WhatsApp Post-venta", pain: "Problemas de adaptación inicial a progresivos.", solution: "Garantía de adaptación física de 30 días destacada y explicada en la web." }
        ];
      case "camila":
        return [
          { stage: "1. Descubrimiento", action: "Ve a una micro-influencer de Urabá modelando gafas de sol de Óptica Escorcia.", touchpoint: "Instagram / TikTok", pain: "Considera que las gafas de marca son impagables.", solution: "Landing Page de promociones exclusivas para estudiantes con precios transparentes." },
          { stage: "2. Consideración", action: "Navega por la sección de Gafas de Sol y Monturas Retro.", touchpoint: "Catálogo Móvil", pain: "Indecisión de estilo y aprobación social.", solution: "Opción de compartir la ficha del producto por WhatsApp a sus amigas directamente." },
          { stage: "3. Conversión", action: "Separa su cita visual seleccionando la opción de 'Promoción Estudiantil' en la web.", touchpoint: "Formulario Inteligente de Reservas", pain: "Sistemas de pago complejos.", solution: "Opción de reservar gratis, pagando en tienda física por Nequi o Daviplata." },
          { stage: "4. Servicio", action: "Va a la óptica, compra las gafas retro con lente antirreflejo y se toma una selfie.", touchpoint: "Punto de Venta Apartadó", pain: "Punto de venta tradicional aburrido.", solution: "Espacio moderno con iluminación excelente y asesores de estilo." },
          { stage: "5. Fidelización", action: "Sigue la cuenta de Instagram y recibe cupones de descuento para su cumpleaños.", touchpoint: "Redes Sociales / Email", pain: "Desconexión con la marca tras la compra.", solution: "Boletín de moda óptica y tendencias de temporada enviado bimestralmente." }
        ];
      case "carlos":
        return [
          { stage: "1. Descubrimiento", action: "Busca en Google 'gafas premium y lentes digitales en Apartadó'.", touchpoint: "Google Search (SEO Técnico)", pain: "Sitios lentos que consumen su valioso tiempo.", solution: "Sitio web ultra-rápido optimizado en servidores LiteSpeed de alto rendimiento." },
          { stage: "2. Consideración", action: "Ingresa a la web y lee en el blog un artículo sobre 'Tratamientos antirreflejo para cirujanos'.", touchpoint: "Blog Técnico / Portafolio Lujo", pain: "Falta de sustento científico sobre los lentes.", solution: "Explicaciones técnicas macro, detallando materiales, herencia y patentes oftálmicas." },
          { stage: "3. Conversión", action: "Agenda su cita médica de optometría computarizada para el domingo por la mañana.", touchpoint: "Reserva Avanzada de Citas", pain: "Olvidar la cita por su agenda saturada.", solution: "Recordatorios SMS/WhatsApp automáticos y opción de agregar a Google Calendar." },
          { stage: "4. Servicio", action: "Llega puntualmente a su cita, se le realiza el examen con tecnología computarizada y compra Ray-Ban.", touchpoint: "Consultorio Óptica Escorcia", pain: "Pérdida de tiempo en papeleo manual.", solution: "Historia clínica pre-sincronizada digitalmente desde los datos del agendador web." },
          { stage: "5. Fidelización", action: "Recibe facturación electrónica al instante y recordatorio corporativo de renovación.", touchpoint: "E-mail Corporativo", pain: "Dificultades en su contabilidad empresarial.", solution: "Integración automática de facturación y canal VIP de soporte posventa." }
        ];
      default:
        return [
          { stage: "1. Descubrimiento", action: "Busca en internet recomendaciones de 'salud visual para niños' en Apartadó.", touchpoint: "Google / Facebook Grupos", pain: "Incertidumbre sobre qué montura resiste a un niño.", solution: "Artículos educativos en el blog y catálogo de monturas flexibles de silicona." },
          { stage: "2. Consideración", action: "Entra a la sección de Lentes Infantiles y confirma la garantía extendida contra roturas.", touchpoint: "Sección de Garantías / Catálogo", pain: "Miedo a gastar dinero y que el niño las rompa al día siguiente.", solution: "Destacar la política de 'Garantía Infantil Antirroturas Sinergia' en el sitio." },
          { stage: "3. Conversión", action: "Agenda una cita doble 'Mamá + Hijo' usando el selector inteligente familiar.", touchpoint: "Agendador Familiar", pain: "Dificultad de agendar múltiples citas juntas.", solution: "Módulo que permite agendar turnos consecutivos para toda la familia en un paso." },
          { stage: "4. Servicio", action: "Asiste a la óptica. El optómetra evalúa pacientemente al niño y adaptan monturas flexibles.", touchpoint: "Consultorio Pediátrico Escorcia", pain: "Estrés del niño en la consulta clínica.", solution: "Optometría infantil cálida con asesores preparados y juguetes interactivos." },
          { stage: "5. Fidelización", action: "Recibe un mensaje con consejos de cuidado y aviso de control a los 6 meses.", touchpoint: "WhatsApp Educativo", pain: "Control pediátrico irregular.", solution: "Campaña de seguimiento preventivo cada semestre por el rápido cambio de fórmula infantil." }
        ];
    }
  };

  const steps = getJourneySteps(selectedPersona);

  return (
    <div className="my-8 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-900 font-sans tracking-tight">
          Buyer Personas y Mapas de Experiencia (Customer Journey)
        </h3>
        <p className="text-slate-500 text-sm mt-1">
          Explore los arquetipos de pacientes definidos para Óptica Escorcia y la ruta de conversión diseñada para eliminar fricciones en cada fase del proceso de compra.
        </p>
      </div>

      {/* Tabs list */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 pb-4 mb-6">
        {BUYER_PERSONAS.map((p) => (
          <button
            key={p.id}
            id={`persona-tab-${p.id}`}
            onClick={() => setActivePersonaId(p.id)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
              activePersonaId === p.id
                ? "bg-brand-dark text-white shadow-xs"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100 hover:border-slate-200"
            }`}
          >
            {p.name} <span className="text-[10px] opacity-60 font-mono">({p.age} años)</span>
          </button>
        ))}
      </div>

      {/* Persona profile card & CJM */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Persona Details Card */}
        <div className="lg:col-span-4 bg-slate-50 border border-slate-100 rounded-xl p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                referrerPolicy="no-referrer"
                src={selectedPersona.avatar}
                alt={selectedPersona.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-xs"
              />
              <div>
                <h4 className="text-base font-bold text-slate-950 leading-tight">{selectedPersona.name}</h4>
                <p className="text-xs text-teal-800 font-medium">{selectedPersona.role}</p>
                <p className="text-[10px] text-slate-400 font-mono">Nivel de Ingresos: {selectedPersona.income}</p>
              </div>
            </div>

            {/* Pain Points */}
            <div>
              <h5 className="text-[10px] font-bold text-rose-800 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> Dolores y Frustraciones
              </h5>
              <ul className="space-y-1 bg-rose-50/50 p-2.5 rounded-lg border border-rose-100/30">
                {selectedPersona.painPoints.map((p, i) => (
                  <li key={i} className="text-xs text-rose-950 leading-relaxed flex items-start gap-1">
                    <span className="text-rose-500 mt-1">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Needs */}
            <div>
              <h5 className="text-[10px] font-bold text-teal-800 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Necesidades Clínicas / de Estilo
              </h5>
              <ul className="space-y-1 bg-teal-50/50 p-2.5 rounded-lg border border-teal-100/30">
                {selectedPersona.needs.map((n, i) => (
                  <li key={i} className="text-xs text-teal-950 leading-relaxed flex items-start gap-1">
                    <span className="text-teal-500 mt-1">•</span>
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Digital Behavior */}
            <div>
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Comportamiento Digital
              </h5>
              <p className="text-slate-600 text-xs leading-relaxed bg-white p-2.5 rounded-lg border border-slate-100">
                {selectedPersona.digitalBehavior}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200/50 pt-3 mt-4 text-[10px] text-slate-400 font-mono text-center">
            Petición de conversión adaptada para Urabá.
          </div>
        </div>

        {/* Customer Journey Steps Visualizer */}
        <div className="lg:col-span-8 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Layers className="w-4.5 h-4.5 text-slate-600" />
              Ruta del Paciente de Óptica Escorcia (Customer Journey)
            </h4>

            {/* Steps timeline vertical */}
            <div className="space-y-4">
              {steps.map((step, idx) => (
                <div key={idx} className="relative flex gap-4 pl-6 group">
                  {/* Timeline connector line */}
                  {idx < steps.length - 1 && (
                    <div className="absolute left-2.5 top-6 bottom-0 w-0.5 bg-slate-100 group-hover:bg-slate-200 transition-colors" />
                  )}
                  {/* Timeline bullet */}
                  <div className="absolute left-0 top-1.5 w-5.5 h-5.5 rounded-full bg-brand-dark border border-white flex items-center justify-center text-[10px] font-mono text-white shadow-xs">
                    {idx + 1}
                  </div>

                  <div className="flex-1 bg-slate-50 hover:bg-slate-100/70 border border-slate-100 rounded-xl p-3.5 transition-all duration-200">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <span className="text-xs font-bold text-slate-950">{step.stage}</span>
                      <span className="text-[10px] px-2 py-0.5 bg-white border border-slate-200 rounded-full font-mono text-slate-500 max-w-fit">
                        Canal: {step.touchpoint}
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed mb-1.5">
                      <strong>Acción del Paciente:</strong> {step.action}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2 pt-2 border-t border-slate-200/40 text-[11px]">
                      <div>
                        <span className="font-semibold text-rose-800 block mb-0.5">Fricción / Riesgo:</span>
                        <span className="text-slate-600 leading-relaxed">{step.pain}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-teal-800 block mb-0.5">Solución Sinergia:</span>
                        <span className="text-slate-600 leading-relaxed">{step.solution}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
