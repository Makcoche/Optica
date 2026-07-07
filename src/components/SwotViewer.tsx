import React, { useState } from "react";
import { SWOT_ITEMS } from "../data/proposalData";
import { SWOTItem } from "../types";
import { ArrowUpRight, ShieldAlert, Heart, TrendingUp, HelpCircle } from "lucide-react";

export default function SwotViewer() {
  const [selectedItem, setSelectedItem] = useState<SWOTItem | null>(SWOT_ITEMS[0]);

  const typeConfig = {
    F: { label: "Fortalezas", color: "border-teal-500 bg-teal-50/50 text-teal-800", icon: Heart },
    D: { label: "Debilidades", color: "border-amber-500 bg-amber-50/50 text-amber-800", icon: HelpCircle },
    O: { label: "Oportunidades", color: "border-sky-500 bg-sky-50/50 text-sky-800", icon: TrendingUp },
    A: { label: "Amenazas", color: "border-rose-500 bg-rose-50/50 text-rose-800", icon: ShieldAlert },
  };

  return (
    <div className="my-8 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-6">
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-slate-900 font-sans tracking-tight">
          Matriz DOFA Estratégica Interactiva
        </h3>
        <p className="text-slate-500 text-sm mt-1">
          Haga clic en cualquiera de los factores estratégicos identificados para visualizar las recomendaciones específicas de mitigación y plan de acción de Sinergia.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* The Matrix Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(["F", "O", "D", "A"] as const).map((type) => {
            const items = SWOT_ITEMS.filter((item) => item.type === type);
            const config = typeConfig[type];
            const Icon = config.icon;

            return (
              <div key={type} className={`border rounded-xl p-4 flex flex-col justify-between transition-all ${config.color}`}>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className="w-5 h-5" />
                    <span className="font-semibold text-sm tracking-wider uppercase">{config.label}</span>
                  </div>
                  <div className="space-y-2">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        id={`swot-btn-${item.id}`}
                        onClick={() => setSelectedItem(item)}
                        className={`w-full text-left p-2.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-between group ${
                          selectedItem?.id === item.id
                            ? "bg-brand-dark text-white shadow-sm"
                            : "bg-white/80 text-slate-700 hover:bg-white border border-slate-100 hover:border-slate-200"
                        }`}
                      >
                        <span className="truncate">{item.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Action Panel */}
        <div className="lg:col-span-5 bg-slate-50 rounded-xl p-5 border border-slate-100 flex flex-col justify-between">
          {selectedItem ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider ${
                  selectedItem.type === "F" ? "bg-teal-100 text-teal-800" :
                  selectedItem.type === "O" ? "bg-sky-100 text-sky-800" :
                  selectedItem.type === "D" ? "bg-amber-100 text-amber-800" : "bg-rose-100 text-rose-800"
                }`}>
                  {typeConfig[selectedItem.type].label}
                </span>
                <span className="text-slate-400 text-xs font-mono">ID: {selectedItem.id}</span>
              </div>
              <h4 className="text-base font-semibold text-slate-900 font-sans tracking-tight">
                {selectedItem.title}
              </h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                {selectedItem.description}
              </p>
              
              <div className="pt-4 border-t border-slate-200">
                <h5 className="text-xs font-semibold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                  Estrategia y Plan de Sinergia:
                </h5>
                <p className="text-slate-700 text-sm leading-relaxed bg-white p-3 rounded-lg border border-slate-100 font-sans italic">
                  &ldquo;{selectedItem.actionPlan}&rdquo;
                </p>
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <p className="text-sm">Selecciona cualquier factor de la matriz DOFA para ver su plan estratégico.</p>
            </div>
          )}
          
          <div className="mt-4 text-[10px] text-slate-400 italic text-right">
            Estudio estratégico ajustado al mercado óptico de Apartadó y Urabá, 2026.
          </div>
        </div>
      </div>
    </div>
  );
}
