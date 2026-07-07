import React, { useState } from "react";
import { Network, ArrowRight, HelpCircle, FileText, CheckCircle } from "lucide-react";

interface SitemapNode {
  id: string;
  label: string;
  slug: string;
  purpose: string;
  seoKeywords: string;
  features: string[];
}

export default function SitemapFlow() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("inicio");

  const nodes: Record<string, SitemapNode> = {
    inicio: {
      id: "inicio",
      label: "Home Page (Inicio)",
      slug: "/",
      purpose: "Eje central de la plataforma. Captura, califica y enruta a los pacientes mediante prueba social, catálogo y reserva ágil.",
      seoKeywords: "optica en apartado, examen de la vista uraba, gafas de sol colombia",
      features: ["Hero banner persuasivo", "Selector de intención rápido", "Carrusel de marcas importadas", "Reseñas verificadas", "Widget WhatsApp"],
    },
    nosotros: {
      id: "nosotros",
      label: "Nosotros (Clínica)",
      slug: "/nosotros",
      purpose: "Construir credibilidad clínica indiscutible. Resaltar la trayectoria del Dr. Escorcia y la idoneidad médica del equipo.",
      seoKeywords: "optometra certificado apartado, historia optica escorcia",
      features: ["Biografía del Dr. Escorcia", "Certificaciones e instalaciones", "Valores corporativos de Sinergia", "Galería del consultorio físico"],
    },
    examenes: {
      id: "examenes",
      label: "Exámenes Visuales",
      slug: "/servicios/examenes-visuales",
      purpose: "Explicar didácticamente los tipos de exámenes para calmar dudas de los pacientes (pediátricos, computarizados, etc.).",
      seoKeywords: "examen visual computarizado, optometria infantil apartado",
      features: ["Detalle de exámenes clínicos", "Preguntas frecuentes pediátricas", "Infografía de tecnología oftálmica", "CTA directo a agendar"],
    },
    monturas: {
      id: "monturas",
      label: "Catálogo de Monturas",
      slug: "/catalogo/monturas",
      purpose: "Mostrar la colección premium de monturas oftálmicas y de sol de marcas internacionales.",
      seoKeywords: "monturas de lujo apartado, gafas de sol carrera ray-ban",
      features: ["Filtros avanzados por marca/rostro", "Macro fotografía de alta definición", "Detalles de bisagras y acetatos", "Ficha técnica para cotizar"],
    },
    contacto: {
      id: "contacto",
      label: "Contacto y Ubicación",
      slug: "/contacto",
      purpose: "Facilitar el contacto físico o telefónico. Proporcionar mapas dinámicos y formularios de cotización seguros.",
      seoKeywords: "direccion optica escorcia apartado, telefono citas optica",
      features: ["Formulario de cotización inteligente", "Mapa de Google Maps localizable", "Dirección de Apartadó e indicaciones", "Horarios de atención flexibles"],
    },
    blog: {
      id: "blog",
      label: "Blog de Salud Visual",
      slug: "/blog",
      purpose: "Educar visualmente al Urabá y atraer miles de visitas orgánicas mensuales mediante artículos SEO informativos.",
      seoKeywords: "sintomas fatiga visual, proteger ojos de pantallas",
      features: ["Buscador de artículos", "Categorías (Moda, Salud, Niños)", "Botones de compartir en WhatsApp/Facebook", "Suscripción a boletín"],
    },
    agendador: {
      id: "agendador",
      label: "Agenda tu Cita (Motor)",
      slug: "/reservar-cita",
      purpose: "Módulo integrado para agendar exámenes en tiempo real sin llamar por teléfono ni chatear.",
      seoKeywords: "apartar cita optica online, agendar optometra apartado",
      features: ["Selector de fecha/hora en vivo", "Confirmación automática SMS/Email", "Alerta directa WhatsApp Business", "Integración Google Calendar"],
    }
  };

  const selectedNode = nodes[selectedNodeId] || nodes.inicio;

  return (
    <div className="my-8 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-900 font-sans tracking-tight">
          Arquitectura Estructural de URL e Información (Sitemap Interactivo)
        </h3>
        <p className="text-slate-500 text-sm mt-1">
          Haga clic en cualquiera de las páginas del Sitemap de Óptica Escorcia para inspeccionar su estructura de enlaces, objetivos estratégicos y palabras clave SEO sugeridas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Interactive Visual Map Column */}
        <div className="lg:col-span-7 flex flex-col justify-center bg-slate-50 border border-slate-100 rounded-xl p-5 min-h-[350px]">
          <div className="flex flex-col items-center gap-4">
            {/* Root node */}
            <button
              onClick={() => setSelectedNodeId("inicio")}
              className={`px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-sm border ${
                selectedNodeId === "inicio"
                  ? "bg-brand-dark text-white border-brand-dark scale-105 ring-2 ring-brand-dark ring-offset-2"
                  : "bg-white text-slate-800 border-slate-200 hover:border-slate-300"
              }`}
            >
              🌐 Inicio (Home Page)
            </button>

            {/* Downward Arrow */}
            <div className="w-0.5 h-6 bg-slate-300 relative">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-slate-400" />
            </div>

            {/* Child nodes grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full max-w-lg">
              {(["nosotros", "examenes", "monturas", "contacto", "blog", "agendador"] as const).map((nodeKey) => {
                const node = nodes[nodeKey];
                const isActive = selectedNodeId === nodeKey;

                return (
                  <button
                    key={nodeKey}
                    onClick={() => setSelectedNodeId(nodeKey)}
                    className={`p-3 rounded-lg text-xs font-semibold text-center transition-all duration-200 shadow-xs border flex flex-col items-center justify-center gap-1 min-h-[76px] ${
                      isActive
                        ? "bg-teal-900 text-white border-teal-950 scale-105 ring-2 ring-teal-700 ring-offset-1"
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span className="opacity-90">{nodeKey === "agendador" ? "📅" : "📄"}</span>
                    <span>{node.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 mt-6 justify-center text-slate-400 text-xs">
            <Network className="w-4 h-4 text-slate-400" />
            <span>Jerarquía Plana optimizada para indexación veloz en buscadores.</span>
          </div>
        </div>

        {/* Selected Page Details Panel */}
        <div className="lg:col-span-5 bg-white border border-slate-100 rounded-xl p-5 flex flex-col justify-between shadow-xs">
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                Propiedades del Enlace (URL)
              </span>
              <div className="flex items-center gap-2">
                <h4 className="text-base font-bold text-slate-950">{selectedNode.label}</h4>
                <code className="text-xs px-2 py-0.5 bg-slate-100 text-slate-800 rounded font-mono border border-slate-200/50">
                  {selectedNode.slug}
                </code>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100">
              {/* Strategic Purpose */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Propósito Estratégico
                </span>
                <p className="text-slate-600 text-xs leading-relaxed">
                  {selectedNode.purpose}
                </p>
              </div>

              {/* Target SEO Keywords */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Palabras Clave SEO de Destino (Apartadó)
                </span>
                <p className="text-slate-700 text-xs font-mono bg-slate-50 p-2 rounded-lg border border-slate-200/40">
                  {selectedNode.seoKeywords}
                </p>
              </div>

              {/* Functional Features list */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Componentes Funcionales Clave
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {selectedNode.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-600 bg-teal-50/20 p-1.5 rounded border border-teal-100/10">
                      <CheckCircle className="w-3.5 h-3.5 text-teal-600 flex-shrink-0" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-slate-400 italic text-right">
            Arquitectura de información para Sinergia, Urabá.
          </div>
        </div>
      </div>
    </div>
  );
}
