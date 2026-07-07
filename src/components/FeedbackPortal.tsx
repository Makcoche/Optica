import React, { useState } from "react";
import { CheckSquare, MessageSquare, ShieldAlert, Award, FileCheck, Send, Check } from "lucide-react";

interface CommentRecord {
  id: string;
  author: string;
  role: string;
  chapter: string;
  text: string;
  date: string;
}

export default function FeedbackPortal() {
  const [checklistItems, setChecklistItems] = useState([
    { id: "cl1", task: "Configuración de Servidor LiteSpeed con Cloudflare CDN", category: "Infraestructura", done: true },
    { id: "cl2", task: "Prueba de velocidad móvil (Core Web Vitals > 95)", category: "Rendimiento", done: true },
    { id: "cl3", task: "Activación de Certificado SSL corporativo de 256-bits", category: "Seguridad", done: true },
    { id: "cl4", task: "Marcado estructurado Schema.org LocalBusiness de Apartadó", category: "SEO Local", done: false },
    { id: "cl5", task: "Integración de API de Google Maps con georreferenciación", category: "Funcionalidades", done: false },
    { id: "cl6", task: "Sincronización de correos automáticos del agendador de citas", category: "Funcionalidades", done: false },
    { id: "cl7", task: "Verificación de contraste y etiquetas WCAG 2.2", category: "Accesibilidad", done: false },
    { id: "cl8", task: "Configuración de copias de seguridad redundantes en AWS S3", category: "Seguridad", done: false },
  ]);

  const [comments, setComments] = useState<CommentRecord[]>([
    {
      id: "comm1",
      author: "Dr. Carlos Escorcia",
      role: "Director Científico",
      chapter: "Capítulo 20: Arquitectura Técnica",
      text: "Excelente elección de LiteSpeed. En Apartadó las fluctuaciones de red móvil son constantes y un servidor veloz es crítico para la confianza del paciente. Aprobado.",
      date: "2026-07-06 14:32",
    },
    {
      id: "comm2",
      author: "Martha Lucía Gómez",
      role: "Junta de Coordinación",
      chapter: "Capítulo 10: Buyer Personas",
      text: "Me identifico plenamente con el arquetipo de Madre de Familia. Es crucial destacar la durabilidad infantil de monturas flexibles de silicona en la Home.",
      date: "2026-07-07 09:15",
    },
  ]);

  const [newAuthor, setNewAuthor] = useState("");
  const [newRole, setNewRole] = useState("Director Científico");
  const [newChapter, setNewChapter] = useState("Capítulo 29: Presupuesto y Costos");
  const [newText, setNewText] = useState("");

  const toggleChecklistItem = (id: string) => {
    setChecklistItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newText.trim()) return;

    const record: CommentRecord = {
      id: `comm_${Date.now()}`,
      author: newAuthor,
      role: newRole,
      chapter: newChapter,
      text: newText,
      date: new Date().toISOString().replace("T", " ").substring(0, 16),
    };

    setComments((prev) => [record, ...prev]);
    setNewAuthor("");
    setNewText("");
  };

  return (
    <div className="my-8 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden p-6">
      <div className="mb-6 border-b border-slate-100 pb-4">
        <h3 className="text-xl font-semibold text-slate-900 font-sans tracking-tight flex items-center gap-2">
          <Award className="w-5.5 h-5.5 text-brand-dark" />
          Anexos, Lista de Chequeo y Portal de Aprobación
        </h3>
        <p className="text-slate-500 text-sm mt-1">
          Lista de validación técnica de lanzamiento para Óptica Escorcia y panel oficial de firmas/comentarios de la Junta Directiva.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Launch Checklist column */}
        <div className="lg:col-span-6 space-y-4">
          <h4 className="text-sm font-bold text-slate-950 uppercase tracking-wider flex items-center gap-1.5">
            <CheckSquare className="w-4.5 h-4.5 text-slate-600" />
            Checklist de Control de Calidad Sinergia
          </h4>
          
          <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
            {checklistItems.map((item) => (
              <div
                key={item.id}
                onClick={() => toggleChecklistItem(item.id)}
                className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100 rounded-xl cursor-pointer hover:bg-slate-100/50 transition-all"
              >
                <div className={`w-4.5 h-4.5 rounded border flex items-center justify-center transition-all ${
                  item.done ? "bg-brand-dark border-brand-dark text-white" : "bg-white border-slate-300"
                }`}>
                  {item.done && <Check className="w-3 h-3 stroke-[3]" />}
                </div>

                <div className="flex-1 min-w-0">
                  <span className={`text-xs block truncate ${item.done ? "line-through text-slate-400" : "text-slate-800 font-semibold"}`}>
                    {item.task}
                  </span>
                  <span className="text-[9px] px-1.5 py-0.2 bg-white text-slate-500 border border-slate-200/50 rounded font-mono uppercase mt-0.5 inline-block">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Board Approval Comments and Forms */}
        <div className="lg:col-span-6 space-y-6">
          {/* Comment submission form */}
          <form onSubmit={handleSubmitComment} className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3.5 shadow-2xs">
            <h4 className="text-xs font-bold text-slate-950 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-200/60 pb-2">
              <FileCheck className="w-4 h-4 text-teal-700" />
              Firmar Capítulo o Dejar Comentario de Junta
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Nombre Completo</label>
                <input
                  type="text"
                  placeholder="Ej: Dr. Escorcia"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-brand-dark bg-white"
                  required
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Cargo / Rol</label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-brand-dark bg-white"
                >
                  <option value="Director Científico">Director Científico</option>
                  <option value="Gerente General">Gerente General</option>
                  <option value="Asistente Administrativo">Asistente Administrativo</option>
                  <option value="Junta de Coordinación">Junta de Coordinación</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Capítulo de Referencia</label>
                <select
                  value={newChapter}
                  onChange={(e) => setNewChapter(e.target.value)}
                  className="w-full text-xs border border-slate-200 text-slate-700 rounded-lg p-2 focus:outline-none focus:ring-1 focus:ring-brand-dark bg-white"
                >
                  <option value="Capítulo 7: Diagnóstico Digital">Capítulo 7: Diagnóstico Digital</option>
                  <option value="Capítulo 9: Benchmark Internacional">Capítulo 9: Benchmark Internacional</option>
                  <option value="Capítulo 10: Buyer Personas">Capítulo 10: Buyer Personas</option>
                  <option value="Capítulo 16: Sistema de Diseño UI">Capítulo 16: Sistema de Diseño UI</option>
                  <option value="Capítulo 20: Arquitectura Técnica">Capítulo 20: Arquitectura Técnica</option>
                  <option value="Capítulo 29: Presupuesto y Costos">Capítulo 29: Presupuesto y Costos</option>
                  <option value="General: Viabilidad de Propuesta">General: Viabilidad de Propuesta</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Comentario o Directiva</label>
              <textarea
                placeholder="Escriba su comentario, sugerencia o firma de conformidad..."
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                rows={3}
                className="w-full text-xs border border-slate-200 rounded-lg p-2.5 focus:outline-none focus:ring-1 focus:ring-brand-dark bg-white"
                required
              />
            </div>

            <button
              type="submit"
              id="submit-feedback-btn"
              className="w-full bg-brand-dark text-white hover:bg-slate-850 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-2xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Enviar Firma / Comentario</span>
            </button>
          </form>

          {/* Comment history log */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <MessageSquare className="w-4 h-4 text-slate-400" />
              Historial de Comentarios de la Junta
            </h4>

            <div className="space-y-2.5 max-h-[180px] overflow-y-auto pr-1">
              {comments.map((comm) => (
                <div key={comm.id} className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="flex justify-between items-baseline mb-1">
                    <div>
                      <span className="text-xs font-bold text-slate-900">{comm.author}</span>
                      <span className="text-[9px] text-slate-400 ml-1.5">({comm.role})</span>
                    </div>
                    <span className="text-[9px] text-slate-400 font-mono">{comm.date}</span>
                  </div>
                  <span className="text-[9px] px-1.5 py-0.2 bg-slate-200 text-slate-700 rounded font-mono font-medium block max-w-fit mb-1.5">
                    {comm.chapter}
                  </span>
                  <p className="text-xs text-slate-600 font-sans italic">
                    &ldquo;{comm.text}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
