export interface Chapter {
  id: number;
  title: string;
  iconName: string;
  summary: string;
  group: string;
  details?: any; // Extra structured content for custom interactive visualizer
}

export interface BuyerPersona {
  id: string;
  name: string;
  role: string;
  age: number;
  avatar: string;
  income: string;
  painPoints: string[];
  needs: string[];
  goals: string[];
  digitalBehavior: string;
  buyingProcess: string;
}

export interface Competitor {
  id: string;
  name: string;
  country: string;
  uiRating: number;
  uxRating: number;
  seoRating: number;
  bookingType: string;
  strengths: string[];
  lessons: string;
}

export interface SWOTItem {
  id: string;
  type: "D" | "O" | "F" | "A"; // Debilidades, Oportunidades, Fortalezas, Amenazas
  title: string;
  description: string;
  actionPlan: string;
}

export interface GanttTask {
  id: number;
  phase: string;
  task: string;
  startWeek: number;
  endWeek: number;
  progress: number; // 0 to 100
  owner: "Sinergia" | "Óptica Escorcia" | "Ambos";
}

export interface CostItem {
  id: string;
  name: string;
  category: "Diseño y Front" | "Desarrollo y Backend" | "SEO y Marketing" | "Infraestructura y Licencias" | "Adicionales";
  priceCOP: number;
  description: string;
  isOptional: boolean;
  selectedByDefault: boolean;
}
