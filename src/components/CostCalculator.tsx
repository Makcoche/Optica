import React, { useState } from "react";
import { COST_ITEMS } from "../data/proposalData";
import { CostItem } from "../types";
import { Calculator, DollarSign, ArrowRight, CheckCircle2, Shield, Plus, Minus, Landmark } from "lucide-react";

export default function CostCalculator() {
  const [items, setItems] = useState<CostItem[]>(
    COST_ITEMS.map((item) => ({
      ...item,
      selected: item.selectedByDefault || !item.isOptional,
    }))
  );

  const toggleItem = (itemId: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId && item.isOptional) {
          return { ...item, selected: !item.selected };
        }
        return item;
      })
    );
  };

  // Calculations
  const coreSelectedCount = items.filter((i) => !i.isOptional).length;
  const optionalSelectedCount = items.filter((i) => i.isOptional && i.selected).length;

  const subtotal = items.reduce((acc, curr) => (curr.selected ? acc + curr.priceCOP : acc), 0);
  
  // 10% bundle discount if they select at least 2 optional elements
  const hasBundleDiscount = optionalSelectedCount >= 2;
  const discount = hasBundleDiscount ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  // Format COP Colombian currency
  const formatCOP = (val: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(val);
  };

  // Convert to approximate USD for international context (1 USD = ~4,000 COP)
  const formatUSD = (copVal: number) => {
    const usd = copVal / 4000;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(usd);
  };

  return (
    <div className="my-8 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-6" id="cotizador-seccion">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-900 font-sans tracking-tight">
            Cotizador Interactivo del Expediente Técnico
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            Personalice su propuesta agregando o removiendo módulos opcionales. El sistema calculará el total y los hitos de pago en pesos colombianos.
          </p>
        </div>
        
        {/* Bundle Banner */}
        {hasBundleDiscount ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-1.5 text-center">
            <span className="text-[10px] uppercase font-mono font-bold text-emerald-800 tracking-wider">
              🎉 ¡Descuento de Aliado Aplicado!
            </span>
            <p className="text-xs font-semibold text-emerald-950 mt-0.5">-10% en el total de la inversión</p>
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-center">
            <span className="text-[10px] uppercase font-mono font-bold text-slate-500 tracking-wider">
              💡 Beneficio de Paquete
            </span>
            <p className="text-[11px] text-slate-600 mt-0.5">Sume 2 opcionales y ahorre un 10% en todo</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Item Selection List */}
        <div className="lg:col-span-7 space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => item.isOptional && toggleItem(item.id)}
              className={`p-4 border rounded-xl transition-all duration-150 flex gap-3.5 items-start ${
                item.isOptional ? "cursor-pointer" : "cursor-default"
              } ${
                item.selected
                  ? "bg-teal-50/40 border-brand-dark shadow-3xs"
                  : "bg-white border-slate-200 hover:border-slate-300 opacity-60"
              }`}
            >
              {/* Checkbox indicator */}
              <button
                id={`toggle-btn-${item.id}`}
                disabled={!item.isOptional}
                className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 border mt-0.5 transition-all ${
                  item.selected
                    ? "bg-brand-dark border-brand-dark text-white"
                    : "bg-white border-slate-300"
                }`}
              >
                {item.selected && <span className="text-[10px] font-bold">✓</span>}
              </button>

              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start gap-2">
                  <h4 className="text-xs font-bold text-slate-950 truncate">{item.name}</h4>
                  <span className="text-xs font-bold text-slate-900 font-mono flex-shrink-0">
                    {formatCOP(item.priceCOP)}
                  </span>
                </div>
                
                <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
                  {item.description}
                </p>

                <div className="flex items-center gap-2 mt-2">
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono uppercase tracking-wider">
                    {item.category}
                  </span>
                  {!item.isOptional && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200/50 text-amber-800 font-bold uppercase tracking-wider">
                      Requerido Core
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Totals and Payment Milestones Column */}
        <div className="lg:col-span-5 bg-brand-dark text-white rounded-2xl p-6 flex flex-col justify-between shadow-lg">
          <div className="space-y-6">
            <div className="border-b border-white/15 pb-4">
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-bold">
                Resumen de Inversión
              </span>
              <h4 className="text-lg font-bold font-sans tracking-tight text-white mt-1">
                Óptica Escorcia - Sinergia S.A.
              </h4>
            </div>

            {/* Price lines */}
            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal Módulos</span>
                <span>{formatCOP(subtotal)}</span>
              </div>
              
              {hasBundleDiscount && (
                <div className="flex justify-between text-emerald-400 font-semibold">
                  <span>Descuento de Paquete (-10%)</span>
                  <span>-{formatCOP(discount)}</span>
                </div>
              )}

              <div className="border-t border-white/10 pt-3 flex justify-between items-baseline">
                <span className="text-sm font-semibold font-sans text-white">Inversión Total</span>
                <div className="text-right">
                  <div className="text-xl font-bold text-white">{formatCOP(total)}</div>
                  <div className="text-[10px] text-slate-400">~{formatUSD(total)} USD (Aprox)</div>
                </div>
              </div>
            </div>

            {/* Installment stages */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10 space-y-3">
              <h5 className="text-[10px] uppercase font-mono tracking-wider text-slate-300 font-bold flex items-center gap-1.5">
                <Landmark className="w-3.5 h-3.5 text-teal-400" />
                Hitos y Fases de Pago (0% Intereses)
              </h5>
              
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
                  <div>
                    <span className="font-bold text-teal-300">Hito 1: Inicio (50%)</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Al firmar acta de kickoff</span>
                  </div>
                  <span className="font-mono font-bold text-white">{formatCOP(total * 0.5)}</span>
                </div>

                <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
                  <div>
                    <span className="font-bold text-sky-300">Hito 2: Desarrollo (30%)</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Al aprobar el diseño UI final</span>
                  </div>
                  <span className="font-mono font-bold text-white">{formatCOP(total * 0.3)}</span>
                </div>

                <div className="flex justify-between items-center bg-white/5 p-2 rounded border border-white/5">
                  <div>
                    <span className="font-bold text-emerald-300">Hito 3: Lanzamiento (20%)</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">Pruebas finales y despliegue</span>
                  </div>
                  <span className="font-mono font-bold text-white">{formatCOP(total * 0.2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Call to action print */}
          <div className="mt-6 pt-4 border-t border-white/10 text-center">
            <p className="text-[10px] text-slate-400 italic mb-2">
              * Propuesta válida por 60 días naturales. Impuestos colombianos no incluidos.
            </p>
            <button
              onClick={() => window.print()}
              className="w-full bg-white text-slate-950 hover:bg-slate-100 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              <span>🖨️ Imprimir Expediente Técnico</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
