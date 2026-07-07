import React, { useState } from "react";
import { BENCHMARK_OPTICS } from "../data/proposalData";
import { Competitor } from "../types";
import { Search, Filter, Star, Info } from "lucide-react";

export default function BenchmarkTable() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCompetitor, setSelectedCompetitor] = useState<Competitor | null>(BENCHMARK_OPTICS[0]);

  const filteredCompetitors = BENCHMARK_OPTICS.filter((comp) => {
    return (
      comp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comp.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comp.bookingType.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating / 2);
    const hasHalf = rating % 2 >= 1;
    return (
      <div className="flex items-center gap-0.5 text-amber-500">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-3.5 h-3.5 ${
              i < fullStars
                ? "fill-amber-500"
                : i === fullStars && hasHalf
                ? "fill-amber-300 opacity-80"
                : "text-slate-200"
            }`}
          />
        ))}
        <span className="text-xs text-slate-500 ml-1 font-mono">{rating}/10</span>
      </div>
    );
  };

  return (
    <div className="my-8 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-900 font-sans tracking-tight">
            Benchmark Internacional: 15 Ópticas de Referencia
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            Estudio profundo de 15 referentes mundiales en retail óptico digital para importar las mejores prácticas a Apartadó.
          </p>
        </div>
        
        {/* Search Bar */}
        <div className="relative max-w-xs w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            id="benchmark-search"
            placeholder="Buscar por marca o país..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-dark focus:border-brand-dark bg-slate-50/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Table Container */}
        <div className="lg:col-span-8 border border-slate-100 rounded-xl overflow-hidden shadow-2xs max-h-[450px] overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="p-3">Marca / Origen</th>
                <th className="p-3">Diseño UI</th>
                <th className="p-3">Experiencia UX</th>
                <th className="p-3">SEO</th>
                <th className="p-3">Módulo de Cita</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredCompetitors.length > 0 ? (
                filteredCompetitors.map((comp) => (
                  <tr
                    key={comp.id}
                    onClick={() => setSelectedCompetitor(comp)}
                    className={`cursor-pointer transition-colors hover:bg-slate-50/60 ${
                      selectedCompetitor?.id === comp.id ? "bg-slate-50 font-medium" : ""
                    }`}
                  >
                    <td className="p-3">
                      <div className="font-semibold text-slate-950">{comp.name}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{comp.country}</div>
                    </td>
                    <td className="p-3">{renderStars(comp.uiRating)}</td>
                    <td className="p-3">{renderStars(comp.uxRating)}</td>
                    <td className="p-3">{renderStars(comp.seoRating)}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200/50 text-[10px] font-mono text-slate-600">
                        {comp.bookingType}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-slate-400 italic">
                    No se encontraron ópticas con esos términos de búsqueda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Selected Details Card */}
        <div className="lg:col-span-4 bg-slate-50 rounded-xl p-5 border border-slate-100 flex flex-col justify-between">
          {selectedCompetitor ? (
            <div className="space-y-4">
              <div className="flex justify-between items-start border-b border-slate-200/60 pb-3">
                <div>
                  <h4 className="text-base font-semibold text-slate-900 font-sans tracking-tight">
                    {selectedCompetitor.name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">País de origen: {selectedCompetitor.country}</p>
                </div>
                <span className="bg-brand-dark text-white text-[10px] px-2 py-0.5 rounded font-mono">
                  {selectedCompetitor.bookingType}
                </span>
              </div>

              {/* Strengths */}
              <div>
                <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Fortalezas Clave de Negocio
                </h5>
                <ul className="space-y-1.5">
                  {selectedCompetitor.strengths.map((str, idx) => (
                    <li key={idx} className="text-xs text-slate-700 flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-dark mt-1.5 flex-shrink-0" />
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Adaptability to Óptica Escorcia */}
              <div className="bg-white p-3.5 rounded-lg border border-slate-100">
                <div className="flex items-center gap-1.5 text-teal-800 text-xs font-semibold mb-1.5">
                  <Info className="w-4 h-4 text-teal-600" />
                  <span>Lección para Óptica Escorcia</span>
                </div>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  {selectedCompetitor.lessons}
                </p>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 text-center p-6 text-xs">
              Seleccione una óptica de la lista para ver su análisis de benchmarking.
            </div>
          )}

          <div className="text-[10px] text-slate-400 text-center mt-4">
            Auditoría de benchmarking realizada por Sinergia, Q3 2026.
          </div>
        </div>
      </div>
    </div>
  );
}
