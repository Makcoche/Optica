import React, { useState } from "react";
import { GANTT_TASKS } from "../data/proposalData";
import { GanttTask } from "../types";
import { Calendar, User, Clock, CheckCircle } from "lucide-react";

export default function GanttChart() {
  const [activeTaskFilter, setActiveTaskFilter] = useState<string>("todos");
  const [selectedTaskId, setSelectedTaskId] = useState<number>(GANTT_TASKS[0].id);

  const filteredTasks = GANTT_TASKS.filter((task) => {
    if (activeTaskFilter === "sinergia") return task.owner === "Sinergia";
    if (activeTaskFilter === "optica") return task.owner === "Óptica Escorcia";
    if (activeTaskFilter === "ambos") return task.owner === "Ambos";
    return true;
  });

  const selectedTask = GANTT_TASKS.find((t) => t.id === selectedTaskId) || GANTT_TASKS[0];

  const getOwnerBadge = (owner: string) => {
    if (owner === "Sinergia") return "bg-brand-dark text-white";
    if (owner === "Óptica Escorcia") return "bg-teal-100 text-teal-800 border-teal-200/50";
    return "bg-sky-100 text-sky-800 border-sky-200/50";
  };

  return (
    <div className="my-8 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-900 font-sans tracking-tight">
            Cronograma de Implementación y Ruta Crítica (Gantt)
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            Visualización interactiva de las tareas a lo largo de las 10 semanas de desarrollo para Óptica Escorcia.
          </p>
        </div>

        {/* Filters */}
        <div className="flex bg-slate-100 p-1 rounded-xl max-w-fit border border-slate-200 text-xs font-semibold text-slate-600">
          <button
            onClick={() => setActiveTaskFilter("todos")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTaskFilter === "todos" ? "bg-white text-slate-950 shadow-sm" : "hover:text-slate-950"
            }`}
          >
            Todos
          </button>
          <button
            onClick={() => setActiveTaskFilter("sinergia")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTaskFilter === "sinergia" ? "bg-white text-slate-950 shadow-sm" : "hover:text-slate-950"
            }`}
          >
            Sinergia
          </button>
          <button
            onClick={() => setActiveTaskFilter("ambos")}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTaskFilter === "ambos" ? "bg-white text-slate-950 shadow-sm" : "hover:text-slate-950"
            }`}
          >
            Conjunto
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Gantt Visual Grid Column */}
        <div className="lg:col-span-8 space-y-4 overflow-x-auto min-w-full">
          {/* Calendar Header weeks 1 to 10 */}
          <div className="grid grid-cols-12 gap-1 text-center font-mono text-[9px] text-slate-400 font-bold uppercase border-b border-slate-100 pb-2">
            <div className="col-span-4 text-left">Tarea / Fase</div>
            {[...Array(10)].map((_, i) => (
              <div key={i} className="col-span-1">
                S{i + 1}
              </div>
            ))}
          </div>

          {/* Tasks Bars */}
          <div className="space-y-3">
            {filteredTasks.map((task) => {
              const isSelected = selectedTaskId === task.id;
              // Calculate width and offset based on weeks
              // week start: task.startWeek (1-indexed), end: task.endWeek
              const startCol = task.startWeek;
              const colSpan = task.endWeek - task.startWeek + 1;

              return (
                <div
                  key={task.id}
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`grid grid-cols-12 gap-1 items-center cursor-pointer p-1.5 rounded-lg transition-all ${
                    isSelected ? "bg-slate-50 border border-slate-200/50" : "hover:bg-slate-50/40 border border-transparent"
                  }`}
                >
                  {/* Task label */}
                  <div className="col-span-4 text-xs font-semibold text-slate-800 pr-2 truncate">
                    {task.task}
                  </div>

                  {/* 10 columns for timeline */}
                  <div className="col-span-8 grid grid-cols-8 gap-0.5 relative h-6 items-center">
                    {/* Background grid indicators */}
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="h-full border-r border-slate-100/50 flex-1" />
                    ))}

                    {/* Timeline bar */}
                    <div
                      style={{
                        gridColumnStart: startCol,
                        gridColumnEnd: `span ${colSpan}`,
                      }}
                      className={`h-4.5 rounded-full relative overflow-hidden transition-all duration-300 shadow-2xs flex items-center justify-between px-2.5 ${
                        task.owner === "Sinergia"
                          ? "bg-brand-dark text-white"
                          : task.owner === "Óptica Escorcia"
                          ? "bg-teal-700 text-white"
                          : "bg-sky-700 text-white"
                      }`}
                    >
                      <span className="text-[8px] font-mono font-bold">W{task.startWeek}-{task.endWeek}</span>
                      {task.progress > 0 && (
                        <div
                          style={{ width: `${task.progress}%` }}
                          className="absolute left-0 top-0 bottom-0 bg-white/20 pointer-events-none"
                        />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Task Details Column */}
        <div className="lg:col-span-4 bg-slate-50 rounded-xl p-5 border border-slate-100 flex flex-col justify-between shadow-2xs">
          <div>
            <div className="flex justify-between items-center mb-3">
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase">Detalles de Tarea</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${getOwnerBadge(selectedTask.owner)}`}>
                Responsable: {selectedTask.owner}
              </span>
            </div>

            <h4 className="text-sm font-bold text-slate-950 font-sans tracking-tight mb-2 leading-snug">
              {selectedTask.task}
            </h4>

            <div className="space-y-3 pt-3 border-t border-slate-200/60 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span>
                  <strong>Período:</strong> Semana {selectedTask.startWeek} a Semana {selectedTask.endWeek}
                </span>
              </div>

              <div className="flex items-center gap-2 text-slate-600">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>
                  <strong>Duración estimada:</strong> {(selectedTask.endWeek - selectedTask.startWeek + 1) * 7} días hábiles
                </span>
              </div>

              <div className="flex items-center gap-2 text-slate-600">
                <CheckCircle className="w-4 h-4 text-teal-600" />
                <span>
                  <strong>Progreso actual:</strong> {selectedTask.progress}% completado
                </span>
              </div>

              <div className="bg-white p-3 rounded-lg border border-slate-200/40 mt-3 text-[11px] leading-relaxed text-slate-600">
                <strong>Hito de Entrega:</strong> Al finalizar esta tarea, Sinergia coordinará con la gerencia de Óptica Escorcia para validar los entregables correspondientes a la fase de <em>{selectedTask.phase}</em>.
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 text-center mt-6">
            Planificación basada en ruta crítica de desarrollo ágil de software.
          </div>
        </div>
      </div>
    </div>
  );
}
