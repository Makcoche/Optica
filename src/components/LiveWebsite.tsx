import React, { useState, useRef } from "react";
import LensSimulator from "./LensSimulator";
import InteractiveBanner from "./InteractiveBanner";
import StyleFinderQuiz from "./StyleFinderQuiz";
import EyeStrainTest from "./EyeStrainTest";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  FileText,
  CheckCircle2,
  MapPin,
  Clock3,
  PhoneCall,
  Glasses,
  Search,
  Filter,
  Eye,
  Sparkles,
  Upload,
  ArrowRight,
  BookOpen,
  Info,
  Check,
  RotateCcw,
  Volume2,
  VolumeX,
  Sliders,
  Award,
  ChevronRight,
  MessageCircle,
  HelpCircle,
  X,
  AlertTriangle,
  Map
} from "lucide-react";

// Types for local interactive structures
interface Frame {
  id: string;
  brand: string;
  name: string;
  type: "Oftálmica" | "Sol";
  shape: "Cuadrado" | "Redondo" | "Aviador" | "Cat-Eye";
  material: "Acetato" | "Metal" | "Titanio";
  price: string;
  color: string;
  dimensions: string;
  description: string;
  // SVG points/style representing the glasses frame for the try-on simulation
  svgPath: string;
  svgWidth: number;
  svgHeight: number;
}

interface ContactLens {
  id: string;
  brand: string;
  name: string;
  duration: "Diario" | "Quincenal" | "Mensual";
  type: "Esférico" | "Astigmatismo (Tórico)" | "Multifocal" | "Cosmético";
  material: string;
  waterContent: string;
  boxCount: string;
  price: string;
  description: string;
  image: "box" | "daily" | "toric" | "multifocal";
}

const FRAMES: Frame[] = [
  {
    id: "rayban-wayfarer",
    brand: "Ray-Ban",
    name: "Classic Wayfarer Black",
    type: "Oftálmica",
    shape: "Cuadrado",
    material: "Acetato",
    price: "$549,000 COP",
    color: "Negro Brillante",
    dimensions: "50-22-150 mm",
    description: "La montura más icónica del mundo en acetato pulido italiano. Diseño atemporal ideal para rostros redondos u ovalados.",
    svgWidth: 200,
    svgHeight: 55,
    svgPath: "M10,20 Q40,10 70,20 Q80,20 90,25 Q100,25 110,25 Q120,20 130,20 Q160,10 190,20 Q200,28 190,40 Q180,50 145,50 Q125,50 115,32 Q100,32 85,32 Q75,50 55,50 Q20,50 10,40 Q0,28 10,20"
  },
  {
    id: "oakley-holbrook",
    brand: "Oakley",
    name: "Holbrook Titanium Lite",
    type: "Oftálmica",
    shape: "Cuadrado",
    material: "Titanio",
    price: "$680,000 COP",
    color: "Gris Carbón Mate",
    dimensions: "54-18-143 mm",
    description: "Diseño deportivo premium ultra-liviano de titanio puro de grado aeronáutico. Gran durabilidad y ajuste de tres puntos.",
    svgWidth: 210,
    svgHeight: 52,
    svgPath: "M15,18 H195 C205,18 205,32 195,45 C180,50 150,50 135,42 Q120,30 105,30 Q90,30 75,42 C60,50 30,50 15,45 C5,32 5,18 15,18"
  },
  {
    id: "ch-cateye",
    brand: "Carolina Herrera",
    name: "CH Elegant Tortoise",
    type: "Oftálmica",
    shape: "Cat-Eye",
    material: "Acetato",
    price: "$620,000 COP",
    color: "Carey / Detalles Oro",
    dimensions: "52-19-145 mm",
    description: "Silueta Cat-Eye ultra-sofisticada con terminaciones doradas grabadas. Aporta un realce angular a rostros ovalados y redondos.",
    svgWidth: 200,
    svgHeight: 56,
    svgPath: "M5,10 Q50,22 80,24 Q100,25 120,24 Q150,22 195,10 Q205,10 190,38 Q175,52 145,52 Q125,52 115,35 Q100,35 85,35 Q75,52 55,52 Q25,52 10,38 Q-5,10 5,10"
  },
  {
    id: "carrera-aviator",
    brand: "Carrera",
    name: "Polarized Grand Aviator",
    type: "Sol",
    shape: "Aviador",
    material: "Metal",
    price: "$490,000 COP",
    color: "Oro Satinado / Verde Polarizado",
    dimensions: "58-15-145 mm",
    description: "Gafas de sol de aviador vintage con doble puente de metal noble. Lentes polarizadas de alta fidelidad antirreflejo para Urabá.",
    svgWidth: 210,
    svgHeight: 65,
    svgPath: "M10,15 Q60,15 95,20 H115 Q150,15 200,15 C215,32 195,62 165,62 Q135,62 120,40 Q105,40 90,40 Q75,62 45,62 Q15,62 0,32 C5,15 10,15"
  },
  {
    id: "vogue-round",
    brand: "Vogue Eyewear",
    name: "Round Chic Metallic",
    type: "Oftálmica",
    shape: "Redondo",
    material: "Metal",
    price: "$420,000 COP",
    color: "Oro Rosa / Oro Suave",
    dimensions: "49-21-140 mm",
    description: "Montura circular ultradelgada en metal templado de alta resistencia. Ideal para un look intelectual y suavizar rostros cuadrados.",
    svgWidth: 190,
    svgHeight: 58,
    svgPath: "M15,10 Q55,8 80,25 Q95,25 110,25 Q135,8 175,10 C195,25 185,55 155,55 C125,55 110,38 Q95,38 80,38 C65,38 50,55 20,55 C-10,55 5,25 15,10"
  },
  {
    id: "rayban-clubmaster",
    brand: "Ray-Ban",
    name: "Clubmaster Classic Gold",
    type: "Oftálmica",
    shape: "Redondo",
    material: "Metal",
    price: "$589,000 COP",
    color: "Carey / Dorado",
    dimensions: "51-21-145 mm",
    description: "Diseño vintage clubmaster con puente metálico y cejas de acetato. Un clásico absoluto de la moda oftálmica.",
    svgWidth: 195,
    svgHeight: 54,
    svgPath: "M10,15 Q50,12 80,22 H110 Q140,12 180,15 Q195,15 185,35 Q170,52 145,52 Q125,52 115,34 H75 Q65,52 45,52 Q20,52 10,35 Q5,15 10,15"
  },
  {
    id: "oakley-pitchman",
    brand: "Oakley",
    name: "Pitchman Carbon Tech",
    type: "Oftálmica",
    shape: "Redondo",
    material: "Titanio",
    price: "$695,000 COP",
    color: "Negro Carbono",
    dimensions: "50-19-140 mm",
    description: "Lentes de estilo redondeado con varillas de fibra de carbono ligera y bisagras Hollowpoint sin tornillos.",
    svgWidth: 190,
    svgHeight: 53,
    svgPath: "M12,14 H178 C188,14 188,28 178,41 C165,48 140,48 125,40 Q110,28 95,28 Q80,28 65,40 C50,48 25,48 12,41 C2,28 2,14 12,14"
  },
  {
    id: "rayban-aviator-sol",
    brand: "Ray-Ban",
    name: "Aviator Classic Sol",
    type: "Sol",
    shape: "Aviador",
    material: "Metal",
    price: "$649,000 COP",
    color: "Arista Oro / Verde G-15",
    dimensions: "58-14-135 mm",
    description: "Creadas originalmente en 1937 para los aviadores norteamericanos. Excelente claridad visual y máxima protección UV.",
    svgWidth: 205,
    svgHeight: 64,
    svgPath: "M10,14 Q60,14 95,19 H115 Q150,14 200,14 C215,31 195,61 165,61 Q135,61 120,39 Q105,39 90,39 Q75,61 45,61 Q15,61 0,31 C5,14 10,14"
  },
  {
    id: "ch-vibrant-sol",
    brand: "Carolina Herrera",
    name: "CH Vibrant Summer",
    type: "Sol",
    shape: "Cat-Eye",
    material: "Acetato",
    price: "$720,000 COP",
    color: "Rojo Lafam / Degradado Marrón",
    dimensions: "54-18-140 mm",
    description: "Añade drama y color sofisticado a tu look de sol con este diseño exclusivo en color rojo vibrante.",
    svgWidth: 200,
    svgHeight: 57,
    svgPath: "M5,9 Q50,21 80,23 Q100,24 120,23 Q150,21 195,9 Q205,9 190,37 Q175,51 145,51 Q125,51 115,34 Q100,34 85,34 Q75,51 55,51 Q25,51 10,37 Q-5,9 5,9"
  },
  {
    id: "vogue-casual-sol",
    brand: "Vogue Eyewear",
    name: "Vogue Casual Street",
    type: "Sol",
    shape: "Cat-Eye",
    material: "Acetato",
    price: "$489,000 COP",
    color: "Negro Intenso / Lentes Oscuras",
    dimensions: "53-17-140 mm",
    description: "Montura gruesa retro de estilo cat-eye para el día a día. Liviana, resistente y con protección completa contra los rayos UV.",
    svgWidth: 198,
    svgHeight: 55,
    svgPath: "M6,11 Q50,22 80,24 Q100,25 120,24 Q150,22 192,11 Q202,11 188,38 Q173,51 143,51 Q123,51 113,34 Q98,34 83,34 Q73,51 53,51 Q23,51 9,38 Q-3,11 6,11"
  }
];

const CONTACT_LENSES: ContactLens[] = [
  {
    id: "acuvue-oasys-6",
    brand: "Acuvue",
    name: "Acuvue Oasys con Hydraclear Plus",
    duration: "Quincenal",
    type: "Esférico",
    material: "Senofilcon A (Hidrogel de Silicona)",
    waterContent: "38%",
    boxCount: "Caja de 6 lentes",
    price: "$199,000 COP",
    description: "Excelente hidratación y confort excepcional para ojos expuestos a pantallas y aire acondicionado. Bloqueo UV de clase 1 de última generación.",
    image: "box"
  },
  {
    id: "acuvue-moist-30",
    brand: "Acuvue",
    name: "1-Day Acuvue Moist Desechables",
    duration: "Diario",
    type: "Esférico",
    material: "Etafilcon A",
    waterContent: "58%",
    boxCount: "Caja de 30 lentes",
    price: "$249,000 COP",
    description: "Lentes de contacto diarios desechables ideales para un uso activo y libre de mantenimiento. Máxima higiene y frescura.",
    image: "daily"
  },
  {
    id: "air-optix-hydraglyde",
    brand: "Air Optix",
    name: "Air Optix plus Hydraglyde",
    duration: "Mensual",
    type: "Esférico",
    material: "Lotrafilcon B (Hidrogel de Silicona)",
    waterContent: "33%",
    boxCount: "Caja de 6 lentes",
    price: "$189,000 COP",
    description: "Tecnología de escudo de plasma inteligente que resiste los depósitos de lípidos diarios para una visión clara todo el mes.",
    image: "box"
  },
  {
    id: "biofinity-toric",
    brand: "Biofinity",
    name: "Biofinity Toric para Astigmatismo",
    duration: "Mensual",
    type: "Astigmatismo (Tórico)",
    material: "Comfilcon A",
    waterContent: "48%",
    boxCount: "Caja de 6 lentes",
    price: "$269,000 COP",
    description: "Diseño optimizado de balasto geométrico para una estabilidad excepcional y nitidez constante en astigmatismo elevado.",
    image: "toric"
  },
  {
    id: "dailies-total-1",
    brand: "Dailies",
    name: "Dailies Total 1 de Alcon Ultra Confort",
    duration: "Diario",
    type: "Esférico",
    material: "Delefilcon A (Gradiente de Agua)",
    waterContent: "80% en superficie",
    boxCount: "Caja de 30 lentes",
    price: "$310,000 COP",
    description: "El primer lente de contacto con gradiente de agua del mundo. Casi 100% de agua en la superficie externa para un confort imperceptible.",
    image: "daily"
  },
  {
    id: "acuvue-oasys-multifocal",
    brand: "Acuvue",
    name: "Acuvue Oasys Multifocal Presbicia",
    duration: "Quincenal",
    type: "Multifocal",
    material: "Senofilcon A",
    waterContent: "38%",
    boxCount: "Caja de 6 lentes",
    price: "$299,000 COP",
    description: "Diseño pupilar optimizado para presbicia. Permite una visión perfecta de cerca, a distancias intermedias y de lejos.",
    image: "multifocal"
  }
];

const MODEL_PHOTOS = [
  {
    id: "model-f1",
    name: "Alejandra (Rostro Ovalado)",
    gender: "Femenino",
    url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400&h=400",
    eyesX: 200,
    eyesY: 180,
    eyesWidth: 130
  },
  {
    id: "model-m1",
    name: "Mateo (Rostro Cuadrado)",
    gender: "Masculino",
    url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400&h=400",
    eyesX: 200,
    eyesY: 175,
    eyesWidth: 125
  },
  {
    id: "model-f2",
    name: "Elena (Rostro Redondo)",
    gender: "Femenino",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400",
    eyesX: 200,
    eyesY: 170,
    eyesWidth: 132
  }
];

const DOCTORS = [
  { name: "Dr. Carlos Escorcia", specialty: "Optómetra Clínico y Contactólogo", reg: "Reg. 2841-Col" },
  { name: "Dra. Luz Marina Gómez", specialty: "Optometría Pediátrica y Terapia Visual", reg: "Reg. 3955-Col" }
];

export default function LiveWebsite() {
  // Navigation states
  const [activeTab, setActiveTab] = useState<"inicio" | "catalogo" | "citas" | "nosotros" | "blog">("inicio");

  // Filter states for catalogue
  const [selectedCategory, setSelectedCategory] = useState<"oftalmicas" | "sol" | "contacto">("oftalmicas");
  const [brandFilter, setBrandFilter] = useState<string>("All");
  const [shapeFilter, setShapeFilter] = useState<string>("All");
  const [materialFilter, setMaterialFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Contact lens filters
  const [lensBrandFilter, setLensBrandFilter] = useState<string>("All");
  const [lensDurationFilter, setLensDurationFilter] = useState<string>("All");
  const [lensTypeFilter, setLensTypeFilter] = useState<string>("All");

  // Catalogue detail / Virtual Try-On state
  const [selectedFrame, setSelectedFrame] = useState<Frame>(FRAMES[0]);
  const [isTryOnOpen, setIsTryOnOpen] = useState<boolean>(false);
  
  // Try-On Simulation Controls
  const [selectedModel, setSelectedModel] = useState<any>(MODEL_PHOTOS[0]);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [glassesScale, setGlassesScale] = useState<number>(1.0);
  const [glassesYOffset, setGlassesYOffset] = useState<number>(0);
  const [glassesXOffset, setGlassesXOffset] = useState<number>(0);
  const [glassesColorOverride, setGlassesColorOverride] = useState<string>("");

  // Appointment scheduler states
  const [appointmentStep, setAppointmentStep] = useState<number>(1);
  const [selectedService, setSelectedService] = useState<string>("Examen Completo de Optometría Computarizado");
  const [selectedDoctor, setSelectedDoctor] = useState<string>(DOCTORS[0].name);
  const [selectedDate, setSelectedDate] = useState<string>("2026-07-08");
  const [selectedTime, setSelectedTime] = useState<string>("09:30 AM");
  const [patientName, setPatientName] = useState<string>("");
  const [patientId, setPatientId] = useState<string>("");
  const [patientPhone, setPatientPhone] = useState<string>("");
  const [patientEmail, setPatientEmail] = useState<string>("");
  const [isBooked, setIsBooked] = useState<boolean>(false);
  const [showWhatsappMock, setShowWhatsappMock] = useState<boolean>(false);

  // Accessibility States
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState<boolean>(false);
  const [fontSizeMultiplier, setFontSizeMultiplier] = useState<"normal" | "large" | "xlarge">("normal");
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [screenReaderActive, setScreenReaderActive] = useState<boolean>(false);

  // File upload reference for Try-on
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Blog states
  const [expandedArticle, setExpandedArticle] = useState<number | null>(null);

  // Toast Notification state
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "info" | "error" = "info") => {
    setToast({ message, type });
    speakText(message);
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  // Text reader helper using speech synthesis
  const speakText = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    if (screenReaderActive) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-ES";
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleScreenReader = () => {
    setScreenReaderActive(!screenReaderActive);
    if (!screenReaderActive) {
      setTimeout(() => {
        speakText("Lector de pantalla activado. Pasando cursor sobre elementos leerá su contenido.");
      }, 100);
    } else {
      window.speechSynthesis.cancel();
    }
  };

  // Filter frames
  const filteredFrames = FRAMES.filter((frame) => {
    const categoryType = selectedCategory === "oftalmicas" ? "Oftálmica" : "Sol";
    const matchesCategory = frame.type === categoryType;
    const matchesBrand = brandFilter === "All" || frame.brand === brandFilter;
    const matchesShape = shapeFilter === "All" || frame.shape === shapeFilter;
    const matchesMaterial = materialFilter === "All" || frame.material === materialFilter;
    const matchesSearch =
      frame.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      frame.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      frame.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesBrand && matchesShape && matchesMaterial && matchesSearch;
  });

  // Filter contact lenses
  const filteredContactLenses = CONTACT_LENSES.filter((lens) => {
    const matchesBrand = lensBrandFilter === "All" || lens.brand === lensBrandFilter;
    const matchesDuration = lensDurationFilter === "All" || lens.duration === lensDurationFilter;
    const matchesType = lensTypeFilter === "All" || lens.type === lensTypeFilter;
    const matchesSearch =
      lens.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lens.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lens.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesBrand && matchesDuration && matchesType && matchesSearch;
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setCustomPhotoUrl(event.target.result as string);
          // Auto reset parameters to defaults for new face
          setGlassesScale(1.0);
          setGlassesYOffset(0);
          setGlassesXOffset(0);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientId || !patientPhone) {
      showToast("Por favor complete los campos obligatorios (*)", "error");
      return;
    }
    setIsBooked(true);
    setAppointmentStep(4);
    showToast("¡Cita reservada! Tu código es OE-9921-2026", "success");
  };

  const getFontSizeClass = () => {
    if (fontSizeMultiplier === "large") return "text-lg";
    if (fontSizeMultiplier === "xlarge") return "text-xl";
    return "text-sm";
  };

  return (
    <div
      className={`min-h-screen flex flex-col bg-gradient-to-tr from-slate-50 via-slate-100/40 to-slate-50 transition-colors duration-200 relative overflow-hidden ${
        highContrast ? "bg-black text-white selection:bg-yellow-400 selection:text-black" : "text-slate-800"
      }`}
    >
      {/* Premium subtle ambient glow spots for high-end optical boutique atmosphere */}
      {!highContrast && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-[-15%] left-[-10%] w-[50%] aspect-square rounded-full bg-gradient-to-br from-teal-500/5 to-teal-600/0 blur-[130px]" />
          <div className="absolute top-[35%] right-[-15%] w-[45%] aspect-square rounded-full bg-gradient-to-bl from-amber-500/4 to-amber-600/0 blur-[120px]" />
          <div className="absolute bottom-[-15%] left-[15%] w-[40%] aspect-square rounded-full bg-gradient-to-tr from-emerald-500/5 to-emerald-600/0 blur-[140px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>
      )}
      {/* LOCAL USER WARNING REGARDING AUDIO */}
      {screenReaderActive && (
        <div className="bg-yellow-500 text-slate-950 font-bold p-2 text-center text-xs flex items-center justify-center gap-2 animate-bounce">
          <Volume2 className="w-4 h-4" />
          <span>Lector de Voz de Accesibilidad Activado para Óptica Escorcia</span>
        </div>
      )}

      {/* COMPONENT HEADER / BRAND NAVBAR */}
      <nav
        className={`sticky top-0 z-30 backdrop-blur-md border-b flex flex-col md:flex-row items-center justify-between px-6 py-4.5 transition-all duration-300 ${
          highContrast 
            ? "bg-black text-white border-white shadow-none" 
            : "bg-[#002f6c]/95 text-white border-[#004b87]/40 shadow-[0_4px_25px_rgba(0,47,108,0.25)]"
        }`}
        role="navigation"
        aria-label="Navegación Óptica"
      >
        <div
          className="flex items-center gap-3.5 cursor-pointer group"
          onClick={() => {
            setActiveTab("inicio");
            speakText("Óptica Escorcia Apartadó. Tu salud visual en manos de expertos.");
          }}
          onMouseEnter={() => speakText("Óptica Escorcia Logo")}
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-red-600 to-red-750 flex items-center justify-center text-white shadow-[0_4px_12px_rgba(227,6,19,0.3)] border border-red-400/20 group-hover:scale-105 transition-all duration-350">
            <Glasses className="w-6 h-6 text-white group-hover:rotate-6 transition-transform" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-black text-lg tracking-widest font-display text-white">ÓPTICA ESCORCIA</span>
              <span className="bg-gradient-to-r from-red-600 to-red-750 text-white text-[8px] px-2.5 py-0.5 rounded-full font-extrabold uppercase font-mono tracking-wider shadow-xs">
                Sede Urabá
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-[10px] text-slate-300 font-medium tracking-wide uppercase">Lujo, Salud y Precisión Médica al estilo Lafam</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2.5 mt-4 md:mt-0 text-xs">
          {[
            { id: "inicio", label: "Inicio", icon: Sparkles },
            { id: "catalogo", label: "Catálogo de Monturas", icon: Glasses },
            { id: "citas", label: "Agendar Cita Médica", icon: Calendar },
            { id: "nosotros", label: "Sede y Nosotros", icon: MapPin },
            { id: "blog", label: "Salud Visual (Blog)", icon: BookOpen }
          ].map((tab) => {
            const IconComp = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  speakText(`Navegando a la sección de ${tab.label}`);
                }}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  isTabActive
                    ? highContrast
                      ? "bg-white text-black border-2 border-yellow-400"
                      : "bg-red-600 text-white shadow-[0_4px_12px_rgba(227,6,19,0.35)] border border-red-500/20 scale-[1.02]"
                    : "text-slate-100 hover:text-white hover:bg-white/5"
                }`}
                onMouseEnter={() => speakText(`Sección de ${tab.label}`)}
              >
                <IconComp className={`w-3.5 h-3.5 ${isTabActive ? "text-white" : "text-slate-300"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Accessibility Trigger widget */}
        <div className="flex items-center gap-2 mt-3 md:mt-0">
          <button
            onClick={() => setIsAccessibilityOpen(!isAccessibilityOpen)}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white border border-white/10 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-all hover:border-red-500/30 shadow-xs"
            onMouseEnter={() => speakText("Panel de Accesibilidad")}
          >
            <Sliders className="w-3.5 h-3.5 text-red-400 animate-pulse" />
            <span className="hidden sm:inline font-mono tracking-wider uppercase text-[10px]">Accesibilidad</span>
          </button>
        </div>
      </nav>

      {/* ACCESSIBILITY PANEL WIDGET */}
      {isAccessibilityOpen && (
        <div className="bg-amber-50 text-slate-900 p-4 border-b border-amber-200/50 flex flex-wrap items-center justify-between gap-4 text-xs font-sans">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-700" />
            <div>
              <strong className="block font-bold">Herramientas de Accesibilidad Universal (WCAG 2.2 AA)</strong>
              <p className="text-[10px] text-slate-500">Diseñado para personas de la tercera edad o con debilidad visual en Apartadó.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Font Size Modifier */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[10px] uppercase text-slate-500">Tamaño del Texto:</span>
              <div className="flex bg-slate-200 p-0.5 rounded-lg border border-slate-300">
                <button
                  onClick={() => setFontSizeMultiplier("normal")}
                  className={`px-2 py-1 rounded text-[10px] font-bold ${fontSizeMultiplier === "normal" ? "bg-white shadow-xs" : "opacity-60"}`}
                >
                  Estándar
                </button>
                <button
                  onClick={() => setFontSizeMultiplier("large")}
                  className={`px-2 py-1 rounded text-xs font-bold ${fontSizeMultiplier === "large" ? "bg-white shadow-xs" : "opacity-60"}`}
                >
                  Grande (A+)
                </button>
                <button
                  onClick={() => setFontSizeMultiplier("xlarge")}
                  className={`px-2 py-1 rounded text-sm font-bold ${fontSizeMultiplier === "xlarge" ? "bg-white shadow-xs" : "opacity-60"}`}
                >
                  Muy Grande (A++)
                </button>
              </div>
            </div>

            {/* Contrast Trigger */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[10px] uppercase text-slate-500">Contraste Alto:</span>
              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`px-3 py-1 rounded-lg border font-bold text-[10px] transition-all ${
                  highContrast ? "bg-black text-yellow-400 border-yellow-400" : "bg-white text-slate-800 border-slate-300 hover:bg-slate-100"
                }`}
              >
                {highContrast ? "Desactivar" : "Activar Contraste Negro"}
              </button>
            </div>

            {/* Screen Reader Voice trigger */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[10px] uppercase text-slate-500">Lectura por Voz:</span>
              <button
                onClick={toggleScreenReader}
                className={`px-3 py-1 rounded-lg border font-bold text-[10px] flex items-center gap-1 transition-all ${
                  screenReaderActive ? "bg-teal-600 text-white border-teal-700" : "bg-white text-slate-800 border-slate-300 hover:bg-slate-100"
                }`}
              >
                {screenReaderActive ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5 text-slate-400" />}
                <span>{screenReaderActive ? "Lector Activo" : "Activar Voz"}</span>
              </button>
            </div>

            <button
              onClick={() => setIsAccessibilityOpen(false)}
              className="p-1 hover:bg-slate-200 rounded-full ml-2"
              title="Cerrar barra"
            >
              <X className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        </div>
      )}

      {/* CORE BODY WRAPPER BASED ON ACTIVE TAB */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8">
        
        {/* ==================== TAB 1: INICIO ==================== */}
        {activeTab === "inicio" && (
          <div className="space-y-12 animate-fade-in">
            {/* HERO HERO SECTION WITH INTERACTIVE SLIDER & LIVE JSON CONSOLE */}
            <InteractiveBanner 
              onActionTrigger={(action) => {
                setActiveTab(action as any);
              }}
              speakText={speakText}
              screenReaderActive={screenReaderActive}
            />

            {/* FOUR COOSE CATEGORIES STYLE LAFAM */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Gafas Oftálmicas",
                  desc: "Colecciones con lentes de alta definición formulados. Elige monturas de titanio, acetato italiano o metal liviano.",
                  action: () => {
                    setActiveTab("catalogo");
                    speakText("Abriendo catálogo de gafas oftálmicas.");
                  },
                  btnLabel: "Ver Oftálmicas",
                  gradient: "from-blue-500/5 via-blue-500/0 to-slate-50",
                  icon: Glasses,
                  color: "text-blue-600 bg-blue-50 border-blue-100/50",
                  badge: "FÓRMULA PRECISIÓN"
                },
                {
                  title: "Gafas de Sol",
                  desc: "Protección UV400 premium con estilo. Diseños icónicos Ray-Ban, Oakley, Carrera y Armani 100% auténticos.",
                  action: () => {
                    setActiveTab("catalogo");
                    speakText("Abriendo catálogo de gafas de sol.");
                  },
                  btnLabel: "Ver Gafas de Sol",
                  gradient: "from-red-500/5 via-red-500/0 to-slate-50",
                  icon: Glasses,
                  color: "text-red-600 bg-red-50 border-red-100/50",
                  badge: "PROTECCIÓN UV400"
                },
                {
                  title: "Lentes de Contacto",
                  desc: "Libertad y confort visual 360°. Adaptación de lentes de contacto blandos, tóricos y cosméticos de marcas líderes.",
                  action: () => {
                    setActiveTab("catalogo");
                    speakText("Abriendo sección de lentes de contacto.");
                  },
                  btnLabel: "Cotizar Lentes",
                  gradient: "from-sky-500/5 via-sky-500/0 to-slate-50",
                  icon: Eye,
                  color: "text-sky-600 bg-sky-50 border-sky-100/50",
                  badge: "COMODIDAD DIARIA"
                },
                {
                  title: "Examen de la Vista",
                  desc: "Optometría computarizada de última generación. Diagnóstico clínico completo por médicos especialistas.",
                  action: () => {
                    setActiveTab("citas");
                    speakText("Abriendo agenda para examen de la vista.");
                  },
                  btnLabel: "Agendar Examen",
                  gradient: "from-amber-500/5 via-amber-500/0 to-slate-50",
                  icon: Calendar,
                  color: "text-amber-600 bg-amber-50 border-amber-100/50",
                  badge: "100% PROFESIONAL"
                }
              ].map((card, idx) => {
                const IconComp = card.icon;
                return (
                  <div
                    key={idx}
                    className={`bg-white bg-gradient-to-br ${card.gradient} border border-slate-200/80 rounded-3xl p-6 shadow-xs flex flex-col justify-between hover:border-red-500/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 group/bento relative overflow-hidden`}
                    onMouseEnter={() => speakText(`${card.title}. ${card.desc}`)}
                  >
                    {/* Top glass reflection light line */}
                    <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-red-300/10 to-transparent" />
                    
                    <div>
                      <div className="flex justify-between items-center mb-5">
                        <div className={`w-11 h-11 rounded-2xl ${card.color} border flex items-center justify-center transition-all duration-300 group-hover/bento:scale-105`}>
                          <IconComp className="w-5.5 h-5.5" />
                        </div>
                        <span className="text-[8px] font-mono font-bold tracking-widest text-slate-400 bg-slate-100 px-2 py-1 rounded">
                          {card.badge}
                        </span>
                      </div>
                      
                      <h3 className="font-extrabold text-base text-slate-900 font-display mb-2 group-hover/bento:text-red-600 transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-slate-600 text-xs leading-relaxed font-sans">
                        {card.desc}
                      </p>
                    </div>

                    <button
                      onClick={card.action}
                      className="mt-5 text-[10px] font-extrabold uppercase tracking-widest text-red-600 flex items-center gap-1.5 hover:text-red-700 cursor-pointer group-hover/bento:translate-x-1 transition-transform duration-300"
                    >
                      <span>{card.btnLabel}</span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover/bento:translate-x-0.5" />
                    </button>
                  </div>
                );
              })}
            </section>

            {/* ASESOR DE IMAGEN VIRTUAL (QUIZ) */}
            <section className="space-y-4">
              <div className="text-center max-w-xl mx-auto space-y-1">
                <span className="text-[10px] uppercase font-mono text-teal-600 font-bold">ESTILO PERSONALIZADO</span>
                <h2 className="text-2xl font-bold text-slate-900 font-display">Descubre tu Montura Ideal</h2>
                <p className="text-slate-500 text-xs font-sans">Responde 3 simples preguntas para que nuestro asesor inteligente recomiende tu silueta perfecta según tus facciones y rutina diaria.</p>
              </div>
              <StyleFinderQuiz 
                onSelectFrame={(id) => {
                  const match = FRAMES.find(f => f.id === id);
                  if (match) {
                    setSelectedFrame(match);
                    setIsTryOnOpen(true);
                    setActiveTab("catalogo");
                    speakText(`Cargando probador virtual para ${match.brand} ${match.name}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }} 
              />
            </section>

            {/* MARQUESINA DE SOCIEDAD / MARCAS AUTORIZADAS INTERACTIVAS */}
            <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 space-y-4">
              <div className="text-center space-y-1">
                <span className="text-[10px] uppercase tracking-widest font-mono text-red-600 font-bold block">
                  DISTRIBUIDOR AUTORIZADO DE MARCAS PREMIUM (ESTILO LAFAM)
                </span>
                <p className="text-slate-500 text-[11px]">Haz clic en cualquier logotipo de marca para ver sus monturas disponibles en nuestro catálogo.</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 py-2">
                {[
                  { name: "Ray-Ban", style: "font-serif tracking-tighter italic font-black" },
                  { name: "Oakley", style: "font-sans uppercase tracking-widest font-black italic" },
                  { name: "Carrera", style: "font-sans tracking-wide font-black uppercase text-red-600" },
                  { name: "Carolina Herrera", style: "font-serif tracking-widest font-bold uppercase" },
                  { name: "Vogue Eyewear", style: "font-serif tracking-widest uppercase text-slate-700" }
                ].map((b, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setBrandFilter(b.name);
                      setActiveTab("catalogo");
                      speakText(`Filtrando catálogo por la marca ${b.name}`);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex flex-col items-center justify-center py-4 px-3 bg-white border border-slate-200/80 hover:border-red-500/40 hover:shadow-sm rounded-2xl transition-all cursor-pointer group/brand"
                  >
                    <span className={`text-xs text-slate-700 group-hover/brand:text-red-600 transition-colors ${b.style}`}>
                      {b.name.toUpperCase()}
                    </span>
                    <span className="text-[8px] font-mono text-slate-400 mt-1 uppercase opacity-0 group-hover/brand:opacity-100 transition-opacity">
                      Explorar Monturas
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* SIMULADOR INTERACTIVO DE LENTES */}
            <LensSimulator />

            {/* TESTIMONIOS Y SOCIAL PROOF LOCAL */}
            <section className="space-y-6">
              <div className="text-center max-w-xl mx-auto space-y-1.5">
                <span className="text-[10px] uppercase font-mono text-red-600 font-bold">CONFIANZA COMPROBADA EN URABÁ</span>
                <h2 className="text-2xl font-bold text-slate-900 font-display">La Calidad de Nuestro Servicio Clínico</h2>
                <p className="text-slate-500 text-xs">Vea por qué más de 300 pacientes de Apartadó califican nuestra atención médica con 4.9 estrellas.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    name: "Dra. Liliana Restrepo",
                    role: "Paciente de Apartadó",
                    text: "Excelente la atención del Dr. Carlos. Se nota el profesionalismo y los equipos de optometría computarizada que tienen. Mis lentes progresivos quedaron espectaculares.",
                    stars: 5
                  },
                  {
                    name: "Andrés Felipe Ortega",
                    role: "Comerciante Zona Centro",
                    text: "Buscaba unas gafas de marca Carrera originales y en Apartadó es difícil conseguir. En Óptica Escorcia verifiqué el sello de originalidad y me atendieron muy rápido.",
                    stars: 5
                  },
                  {
                    name: "María Camila Buendía",
                    role: "Docente de Primaria",
                    text: "Traje a mi hijo para control de terapia visual con la Dra. Luz. Tiene un trato hermoso con los niños y nos explicó todo con muchísima claridad. ¡Muy recomendados!",
                    stars: 5
                  }
                ].map((test, i) => (
                  <div key={i} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
                    <div className="flex text-amber-500 gap-0.5">
                      {Array.from({ length: test.stars }).map((_, s) => (
                        <span key={s} className="text-base">★</span>
                      ))}
                    </div>
                    <p className="text-slate-600 text-xs leading-relaxed italic">"{test.text}"</p>
                    <div className="border-t border-slate-100 pt-3 flex flex-col">
                      <strong className="text-slate-900 text-xs font-bold font-sans">{test.name}</strong>
                      <span className="text-[10px] text-slate-400 font-mono">{test.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* CALL TO ACTION DE CIERRE DE HOME */}
            <section className="bg-gradient-to-r from-[#002f6c] to-[#004b87] text-white rounded-3xl p-8 md:p-12 text-center space-y-6 shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-radial-gradient from-red-500/15 to-transparent pointer-events-none" />
              <div className="max-w-2xl mx-auto space-y-4 relative z-10">
                <span className="bg-red-600 text-white text-[9px] px-3 py-1 rounded-full font-extrabold uppercase font-mono inline-block">
                  CAMPAÑA DE SALUD VISUAL URABÁ
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold font-display leading-tight">
                  ¿Cuándo fue tu último examen visual completo?
                </h2>
                <p className="text-slate-200 text-xs md:text-sm max-w-lg mx-auto leading-relaxed">
                  No dejes tu salud para después. La fatiga ocular digital y la pérdida de nitidez progresiva afectan tu rendimiento diario. Agenda hoy mismo con nuestros médicos.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setActiveTab("citas")}
                    className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center gap-2 cursor-pointer border border-red-500/30"
                  >
                    <Calendar className="w-4 h-4 text-white" />
                    <span>Agendar Cita Ahora</span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== TAB 2: CATÁLOGO DE MONTURAS ==================== */}
        {activeTab === "catalogo" && (
          <div className="space-y-8 animate-fade-in">
            {/* Header section with virtual try-on info */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-800 text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                  <span>PREMIUM VIRTUAL TRY-ON</span>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 font-display">Galería de Monturas e Innovación Visual</h2>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Explore nuestro portafolio de monturas médicas y de sol originales. Seleccione cualquier modelo y use nuestro **Probador Virtual** para ver cómo luce sobre modelos o con una foto de su propio rostro.
                </p>
              </div>

              {/* Try on shortcut widget */}
              <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-center gap-3 w-full md:w-auto">
                <div className="w-10 h-10 rounded-xl bg-[#002f6c] flex items-center justify-center text-white">
                  <Glasses className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase font-mono">Probador Activo</span>
                  <strong className="text-xs text-slate-800 font-sans block">{selectedFrame.brand} {selectedFrame.name}</strong>
                  <button
                    onClick={() => {
                      setIsTryOnOpen(true);
                      speakText(`Abriendo el probador virtual para la montura ${selectedFrame.name}`);
                    }}
                    className="text-[10px] font-bold text-red-600 hover:underline flex items-center gap-1 mt-0.5"
                  >
                    <span>Lanzar Probador Virtual 3D</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {/* CATEGORY SELECTOR FOR THE THREE MAIN CATALOGS */}
            <div className="grid grid-cols-3 gap-2 md:gap-4 max-w-3xl mx-auto bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
              <button
                onClick={() => {
                  setSelectedCategory("oftalmicas");
                  speakText("Catálogo de Gafas Oftálmicas cargado");
                }}
                className={`flex flex-col md:flex-row items-center justify-center gap-2 py-3 px-3 rounded-xl font-bold uppercase text-[10px] md:text-xs tracking-wider transition-all cursor-pointer ${
                  selectedCategory === "oftalmicas"
                    ? "bg-[#002f6c] text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                }`}
              >
                <Glasses className="w-4 h-4" />
                <span>Gafas Oftálmicas</span>
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("sol");
                  speakText("Catálogo de Gafas de Sol cargado");
                }}
                className={`flex flex-col md:flex-row items-center justify-center gap-2 py-3 px-3 rounded-xl font-bold uppercase text-[10px] md:text-xs tracking-wider transition-all cursor-pointer ${
                  selectedCategory === "sol"
                    ? "bg-[#002f6c] text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                }`}
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Gafas de Sol</span>
              </button>
              <button
                onClick={() => {
                  setSelectedCategory("contacto");
                  speakText("Catálogo de Lentes de Contacto cargado");
                }}
                className={`flex flex-col md:flex-row items-center justify-center gap-2 py-3 px-3 rounded-xl font-bold uppercase text-[10px] md:text-xs tracking-wider transition-all cursor-pointer ${
                  selectedCategory === "contacto"
                    ? "bg-[#002f6c] text-white shadow-md"
                    : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                }`}
              >
                <Eye className="w-4 h-4 text-red-500" />
                <span>Lentes de Contacto</span>
              </button>
            </div>

            {/* FILTERS AND SEARCH PANEL */}
            {selectedCategory === "contacto" ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-3xs flex flex-col md:flex-row gap-4 items-center justify-between text-xs font-sans animate-fade-in">
                {/* Search Bar */}
                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar lentes de contacto..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-slate-900 bg-slate-50/50 text-xs"
                  />
                </div>

                {/* Lens Filters */}
                <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                  {/* Brand */}
                  <div className="flex items-center gap-1.5">
                    <Filter className="w-3 h-3 text-slate-400" />
                    <span className="text-[10px] font-bold uppercase text-slate-400 font-mono">Marca:</span>
                    <select
                      value={lensBrandFilter}
                      onChange={(e) => setLensBrandFilter(e.target.value)}
                      className="border border-slate-200 bg-white p-1 rounded text-xs focus:outline-none focus:ring-1 focus:ring-slate-900"
                    >
                      <option value="All">Todas</option>
                      <option value="Acuvue">Acuvue</option>
                      <option value="Air Optix">Air Optix</option>
                      <option value="Biofinity">Biofinity</option>
                      <option value="Dailies">Dailies</option>
                    </select>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400 font-mono">Reemplazo:</span>
                    <select
                      value={lensDurationFilter}
                      onChange={(e) => setLensDurationFilter(e.target.value)}
                      className="border border-slate-200 bg-white p-1 rounded text-xs focus:outline-none focus:ring-1 focus:ring-slate-900"
                    >
                      <option value="All">Todos</option>
                      <option value="Diario">Diario</option>
                      <option value="Quincenal">Quincenal</option>
                      <option value="Mensual">Mensual</option>
                    </select>
                  </div>

                  {/* Type */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400 font-mono">Tipo:</span>
                    <select
                      value={lensTypeFilter}
                      onChange={(e) => setLensTypeFilter(e.target.value)}
                      className="border border-slate-200 bg-white p-1 rounded text-xs focus:outline-none focus:ring-1 focus:ring-slate-900"
                    >
                      <option value="All">Todos</option>
                      <option value="Esférico">Esférico</option>
                      <option value="Astigmatismo (Tórico)">Tórico (Astigmatismo)</option>
                      <option value="Multifocal">Multifocal (Presbicia)</option>
                    </select>
                  </div>

                  {/* Reset */}
                  {(lensBrandFilter !== "All" || lensDurationFilter !== "All" || lensTypeFilter !== "All" || searchQuery !== "") && (
                    <button
                      onClick={() => {
                        setLensBrandFilter("All");
                        setLensDurationFilter("All");
                        setLensTypeFilter("All");
                        setSearchQuery("");
                      }}
                      className="text-[10px] font-bold text-red-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Limpiar filtros</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-3xs flex flex-col md:flex-row gap-4 items-center justify-between text-xs font-sans animate-fade-in">
                {/* Search Bar */}
                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Buscar por modelo o marca..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-slate-900 bg-slate-50/50 text-xs"
                  />
                </div>

                {/* Filters list */}
                <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
                  {/* Brand Filter */}
                  <div className="flex items-center gap-1.5">
                    <Filter className="w-3 h-3 text-slate-400" />
                    <span className="text-[10px] font-bold uppercase text-slate-400 font-mono">Marca:</span>
                    <select
                      value={brandFilter}
                      onChange={(e) => setBrandFilter(e.target.value)}
                      className="border border-slate-200 bg-white p-1 rounded text-xs focus:outline-none focus:ring-1 focus:ring-slate-900"
                    >
                      <option value="All">Todas</option>
                      <option value="Ray-Ban">Ray-Ban</option>
                      <option value="Oakley">Oakley</option>
                      <option value="Carolina Herrera">Carolina Herrera</option>
                      <option value="Carrera">Carrera</option>
                      <option value="Vogue Eyewear">Vogue</option>
                    </select>
                  </div>

                  {/* Shape Filter */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400 font-mono">Forma:</span>
                    <select
                      value={shapeFilter}
                      onChange={(e) => setShapeFilter(e.target.value)}
                      className="border border-slate-200 bg-white p-1 rounded text-xs focus:outline-none focus:ring-1 focus:ring-slate-900"
                    >
                      <option value="All">Todas</option>
                      <option value="Cuadrado">Cuadrado</option>
                      <option value="Redondo">Redondo</option>
                      <option value="Aviador">Aviador</option>
                      <option value="Cat-Eye">Cat-Eye</option>
                    </select>
                  </div>

                  {/* Material Filter */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold uppercase text-slate-400 font-mono">Material:</span>
                    <select
                      value={materialFilter}
                      onChange={(e) => setMaterialFilter(e.target.value)}
                      className="border border-slate-200 bg-white p-1 rounded text-xs focus:outline-none focus:ring-1 focus:ring-slate-900"
                    >
                      <option value="All">Todos</option>
                      <option value="Acetato">Acetato</option>
                      <option value="Metal">Metal</option>
                      <option value="Titanio">Titanio</option>
                    </select>
                  </div>

                  {/* Clear Filter button if modified */}
                  {(brandFilter !== "All" || shapeFilter !== "All" || materialFilter !== "All" || searchQuery !== "") && (
                    <button
                      onClick={() => {
                        setBrandFilter("All");
                        setShapeFilter("All");
                        setMaterialFilter("All");
                        setSearchQuery("");
                      }}
                      className="text-[10px] font-bold text-red-600 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Limpiar filtros</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* MAIN CATALOGUE LAYOUT WITH VIRTUAL TRY-ON OR CONTACT LENSES SPECIAL GRID */}
            {selectedCategory === "contacto" ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
                {/* Contact Lens Cards Grid (lg:col-span-7) */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">Lentes de Contacto Disponibles ({filteredContactLenses.length})</span>
                    <span className="text-[10px] text-slate-400">Garantía Clínica de Adaptación</span>
                  </div>

                  {filteredContactLenses.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center text-slate-500 text-xs">
                      <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                      <span>No encontramos lentes que coincidan con los filtros seleccionados. Intente otra combinación.</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {filteredContactLenses.map((lens) => (
                        <div
                          key={lens.id}
                          className="bg-white border border-slate-200/80 hover:border-red-500/40 rounded-3xl p-5 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer group/lens relative overflow-hidden"
                        >
                          <div>
                            {/* Brand label */}
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-[10px] font-black uppercase font-mono tracking-widest text-red-600">
                                {lens.brand.toUpperCase()}
                              </span>
                              <span className="text-[8px] bg-red-50 text-red-600 font-bold font-mono px-2 py-0.5 rounded-full uppercase tracking-wider">
                                {lens.duration}
                              </span>
                            </div>

                            {/* Contact lens graphic representation */}
                            <div className="w-full h-24 bg-gradient-to-tr from-slate-50 to-slate-100/50 rounded-2xl border border-slate-100 flex items-center justify-center p-4 mb-4 relative overflow-hidden group-hover/lens:from-slate-100">
                              <div className="absolute inset-0 bg-red-500/0 group-hover/lens:bg-red-500/2 transition-colors duration-300 pointer-events-none" />
                              
                              {/* Nice visual container representation */}
                              <div className="relative flex items-center justify-center">
                                {/* Lens Box Visual */}
                                <div className="w-20 h-11 bg-gradient-to-r from-[#002f6c] to-[#004b87] rounded-md shadow-xs border border-white/20 flex flex-col items-center justify-center text-white px-1">
                                  <span className="text-[7px] font-black font-sans uppercase tracking-widest leading-none mb-0.5">{lens.brand}</span>
                                  <div className="w-8 h-0.5 bg-red-500/60 rounded" />
                                  <span className="text-[5px] text-slate-200 font-mono uppercase mt-0.5 leading-none">SOFT_LENS</span>
                                </div>
                                <div className="absolute -right-3 -bottom-1 w-7 h-7 rounded-full border-2 border-dashed border-red-500/30 bg-white/90 flex items-center justify-center text-red-500 font-bold font-mono text-[8px] transform rotate-12">
                                  H2O
                                </div>
                              </div>
                            </div>

                            <h3 className="font-extrabold text-xs text-slate-900 font-display tracking-tight group-hover/lens:text-red-600 transition-colors">
                              {lens.name}
                            </h3>
                            <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                              {lens.description}
                            </p>

                            {/* Key specs chips */}
                            <div className="flex flex-wrap gap-1 mt-2">
                              <span className="text-[8px] bg-slate-50 border border-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono uppercase">
                                Agua: {lens.waterContent}
                              </span>
                              <span className="text-[8px] bg-slate-50 border border-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono uppercase">
                                {lens.type}
                              </span>
                              <span className="text-[8px] bg-slate-50 border border-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono uppercase truncate max-w-[120px]">
                                {lens.material.split(" ")[0]}
                              </span>
                            </div>
                          </div>

                          <div className="border-t border-slate-100 pt-3 mt-4 flex justify-between items-center text-xs">
                            <span className="font-extrabold text-slate-900 font-mono text-[13px] tracking-tight">{lens.price}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedService("Consulta de Lentes de Contacto y Adaptación");
                                setActiveTab("citas");
                                speakText(`Abriendo reserva para adaptación de lentes de contacto ${lens.name}`);
                              }}
                              className="text-[9px] bg-red-600 text-white hover:bg-red-700 font-extrabold uppercase tracking-wider px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all duration-300 shadow-xs cursor-pointer"
                            >
                              <Calendar className="w-3.5 h-3.5 text-white" />
                              <span>Agendar Adaptación</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Column: Contact Lens Informational Column (lg:col-span-5) */}
                <div className="lg:col-span-5">
                  <div className="sticky top-28 bg-white border border-slate-200 rounded-3xl p-5 shadow-md flex flex-col space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                      <Eye className="w-5 h-5 text-red-600" />
                      <div>
                        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900">GUÍA DE ADAPTACIÓN CLÍNICA</h3>
                        <p className="text-[10px] text-slate-400 font-sans">Protocolo de Cuidado de Urabá</p>
                      </div>
                    </div>

                    <div className="space-y-4 text-xs leading-relaxed text-slate-600">
                      <p>
                        Los lentes de contacto son dispositivos médicos que requieren una **valoración de curvatura corneal (queratometría)** y película lagrimal antes de su uso.
                      </p>

                      <div className="bg-red-50/50 border border-red-100 p-3.5 rounded-2xl space-y-2">
                        <strong className="text-red-800 block text-[11px] uppercase tracking-wide font-bold">Ventajas de comprar en Lafam Urabá:</strong>
                        <ul className="list-disc pl-4 space-y-1 text-[10px] text-slate-600">
                          <li>Adaptación y entrenamiento de postura personalizados.</li>
                          <li>Control gratuito de tolerancia a los 15 días de uso.</li>
                          <li>Garantía de originalidad directa de laboratorios (Alcon, Johnson & Johnson, CooperVision).</li>
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <h4 className="font-extrabold text-[11px] text-slate-800 uppercase tracking-wider">Pasos para comprar tus lentes:</h4>
                        <div className="flex gap-2 text-[10px]">
                          <div className="w-5 h-5 rounded-full bg-[#002f6c] text-white flex items-center justify-center font-bold flex-shrink-0">
                            1
                          </div>
                          <div>
                            <strong>Agenda Examen de Adaptación:</strong> Evaluamos tu córnea y te entregamos lentes de prueba.
                          </div>
                        </div>
                        <div className="flex gap-2 text-[10px]">
                          <div className="w-5 h-5 rounded-full bg-[#002f6c] text-white flex items-center justify-center font-bold flex-shrink-0">
                            2
                          </div>
                          <div>
                            <strong>Prueba de Tolerancia:</strong> Usas los lentes de prueba por unos días para asegurar el confort.
                          </div>
                        </div>
                        <div className="flex gap-2 text-[10px]">
                          <div className="w-5 h-5 rounded-full bg-[#002f6c] text-white flex items-center justify-center font-bold flex-shrink-0">
                            3
                          </div>
                          <div>
                            <strong>Compra Directa:</strong> Solicitas tus cajas con tu fórmula exacta y envío a Apartadó y Urabá.
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedService("Consulta de Lentes de Contacto y Adaptación");
                          setActiveTab("citas");
                          speakText("Abriendo reserva para adaptación de lentes de contacto.");
                        }}
                        className="w-full bg-[#002f6c] hover:bg-[#001f4c] text-white text-[10px] font-extrabold uppercase tracking-wider py-3 px-4 rounded-xl transition-all shadow-md text-center cursor-pointer"
                      >
                        Agendar Examen de Lentes de Contacto
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Column: Product Cards Grid (lg:col-span-7) */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">MODELOS DISPONIBLES ({filteredFrames.length})</span>
                    <span className="text-[10px] text-slate-400">Precios en Pesos Colombianos (COP)</span>
                  </div>

                  {filteredFrames.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center text-slate-500 text-xs">
                      <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                      <span>No encontramos monturas que coincidan con los filtros seleccionados. Intente otra combinación.</span>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {filteredFrames.map((frame) => {
                        const isCurrentlySelected = selectedFrame.id === frame.id;
                        return (
                          <div
                            key={frame.id}
                            className={`bg-white border rounded-3xl p-5 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between cursor-pointer hover:-translate-y-0.5 group/prod relative overflow-hidden ${
                              isCurrentlySelected 
                                ? "ring-2 ring-red-600 border-transparent bg-gradient-to-br from-red-500/5 to-transparent" 
                                : "border-slate-200/80 hover:border-slate-300"
                            }`}
                            onClick={() => {
                              setSelectedFrame(frame);
                              speakText(`Seleccionado modelo ${frame.name} de la marca ${frame.brand}.`);
                            }}
                          >
                            {/* Selected active accent badge */}
                            {isCurrentlySelected && (
                              <div className="absolute top-2 right-2 bg-red-600 text-white text-[8px] font-mono font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider z-10">
                                Seleccionado
                              </div>
                            )}

                            <div>
                              {/* Brand label */}
                              <div className="flex justify-between items-start mb-2">
                                <span className="text-[10px] font-black uppercase font-mono tracking-widest text-[#d97706]">
                                  {frame.brand}
                                </span>
                                <span className="text-[8px] bg-slate-100 text-slate-500 font-bold font-mono px-2 py-0.5 rounded uppercase tracking-wider">
                                  {frame.type}
                                </span>
                              </div>

                              {/* Styled Glasses vector representation */}
                              <div className="w-full h-24 bg-gradient-to-tr from-slate-50 to-slate-100/50 rounded-2xl border border-slate-100 flex items-center justify-center p-4 mb-4 relative overflow-hidden transition-all duration-300 group-hover/prod:from-slate-100 group-hover/prod:to-slate-50">
                                <div className="absolute inset-0 bg-red-500/0 group-hover/prod:bg-red-500/2 transition-colors duration-300 pointer-events-none" />
                                <svg width="125" height="42" viewBox="0 0 200 60" className="text-slate-800 fill-none stroke-current stroke-[2.5] drop-shadow-sm transition-transform duration-300 group-hover/prod:scale-105">
                                  <path d={frame.svgPath} className="stroke-slate-900 fill-slate-900/10 transition-colors" />
                                </svg>
                              </div>

                              <h3 className="font-extrabold text-xs text-slate-900 font-display tracking-tight group-hover/prod:text-red-600 transition-colors">
                                {frame.name}
                              </h3>
                              <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                                {frame.description}
                              </p>
                            </div>

                            <div className="border-t border-slate-100 pt-3 mt-4 flex justify-between items-center text-xs">
                              <span className="font-extrabold text-slate-900 font-mono text-[13px] tracking-tight">{frame.price}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedFrame(frame);
                                  setIsTryOnOpen(true);
                                  speakText(`Abriendo el probador virtual para la montura ${frame.name}`);
                                }}
                                className="text-[9px] bg-slate-900 text-white hover:bg-red-600 font-extrabold uppercase tracking-wider px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-all duration-300 shadow-xs cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                                <span>Probar</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Right Column: Interactive Virtual Try-on Simulator (lg:col-span-5) */}
              <div className="lg:col-span-5">
                <div className="sticky top-28 bg-white border border-slate-200 rounded-3xl p-5 shadow-md flex flex-col space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <Glasses className="w-5 h-5 text-[#0f766e]" />
                      <div>
                        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900">PROBADOR VIRTUAL INTERACTIVO</h3>
                        <p className="text-[10px] text-slate-400 font-sans">Visualizador Técnico Sinergia AR</p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setGlassesScale(1.0);
                        setGlassesYOffset(0);
                        setGlassesXOffset(0);
                        setCustomPhotoUrl(null);
                        setGlassesColorOverride("");
                      }}
                      className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-600 transition-colors"
                      title="Restaurar parámetros"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  {/* VIRTUAL STAGE CANVAS */}
                  <div className="relative aspect-square bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 flex items-center justify-center">
                    
                    {/* Pulsing Face Scanner Scanline Overlay */}
                    <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-teal-500/0 via-teal-400 to-teal-500/0 animate-scanline pointer-events-none z-10" />
                    
                    {/* High-tech target reticles */}
                    <div className="absolute inset-6 border border-teal-500/10 pointer-events-none rounded-xl" />
                    
                    <div className="absolute top-3 left-3 font-mono text-[8px] text-teal-400/80 tracking-widest pointer-events-none bg-black/50 px-2 py-0.5 rounded border border-teal-500/10 z-10 uppercase">
                      AR_SIM: ENABLED // FACE_OK
                    </div>

                    {/* Selected Face image */}
                    {customPhotoUrl ? (
                      <img
                        src={customPhotoUrl}
                        alt="Tu foto cargada"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <img
                        src={selectedModel.url}
                        alt={selectedModel.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    )}

                    {/* INTERACTIVE FLOATING GLASSES OVERLAY */}
                    <div
                      className="absolute pointer-events-none select-none transition-all duration-75 flex items-center justify-center"
                      style={{
                        // Position glasses over the model's eyes
                        left: customPhotoUrl ? `calc(50% + ${glassesXOffset}px)` : `calc(50% + ${glassesXOffset}px)`,
                        top: customPhotoUrl ? `calc(45% + ${glassesYOffset}px)` : `calc(43% + ${glassesYOffset}px)`,
                        transform: `translate(-50%, -50%) scale(${glassesScale})`,
                        width: `${selectedFrame.svgWidth}px`,
                        height: `${selectedFrame.svgHeight}px`
                      }}
                    >
                      <svg
                        width="100%"
                        height="100%"
                        viewBox={`0 0 ${selectedFrame.svgWidth} ${selectedFrame.svgHeight}`}
                        className="drop-shadow-lg filter"
                      >
                        <path
                          id="simulator-glasses-lens"
                          d={selectedFrame.svgPath}
                          className="fill-cyan-400/20 stroke-slate-900 stroke-2"
                          style={{
                            fill: glassesColorOverride ? `${glassesColorOverride}33` : "rgba(34, 211, 238, 0.25)"
                          }}
                        />
                        <path
                          id="simulator-glasses-frame"
                          d={selectedFrame.svgPath}
                          className="fill-none stroke-slate-900"
                          strokeWidth="5"
                          style={{
                            stroke: glassesColorOverride ? glassesColorOverride : "#0f172a"
                          }}
                        />
                        {/* Shimmer light effect */}
                        <path
                          d="M10,25 L50,15 M110,25 L150,15"
                          className="stroke-white/40 stroke-2 fill-none"
                        />
                      </svg>
                    </div>

                    {/* Bottom Status / Mode Indicators */}
                    <div className="absolute bottom-3 left-3 bg-black/75 text-white text-[9px] px-2 py-1 rounded font-mono flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-ping" />
                      <span>{selectedFrame.brand} - {selectedFrame.shape}</span>
                    </div>

                    <div className="absolute bottom-3 right-3 bg-black/75 text-white text-[9px] px-2 py-1 rounded font-mono">
                      Escala: {glassesScale.toFixed(2)}x
                    </div>
                  </div>

                  {/* STAGE CONTROLS */}
                  <div className="space-y-3 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    
                    {/* Face Selector */}
                    <div>
                      <span className="text-[9px] font-bold uppercase text-slate-400 font-mono block mb-1.5">Rostro en Simulador:</span>
                      <div className="grid grid-cols-4 gap-2">
                        {MODEL_PHOTOS.map((model) => (
                          <button
                            key={model.id}
                            onClick={() => {
                              setSelectedModel(model);
                              setCustomPhotoUrl(null);
                              speakText(`Cambiando rostro a modelo ${model.name}`);
                            }}
                            className={`p-0.5 rounded-lg border overflow-hidden aspect-square ${
                              selectedModel.id === model.id && !customPhotoUrl ? "ring-2 ring-teal-500 border-transparent" : "border-slate-200"
                            }`}
                          >
                            <img src={model.url} alt={model.name} className="w-full h-full object-cover rounded-md" referrerPolicy="no-referrer" />
                          </button>
                        ))}
                        
                        {/* Custom Photo Upload trigger */}
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className={`border-2 border-dashed rounded-lg flex flex-col items-center justify-center bg-white hover:bg-slate-100 text-slate-400 transition-colors aspect-square ${
                            customPhotoUrl ? "ring-2 ring-teal-500 border-transparent" : "border-slate-200"
                          }`}
                          title="Cargar mi propia foto de cara"
                        >
                          <Upload className="w-4 h-4" />
                          <span className="text-[7px] font-bold font-sans mt-0.5 uppercase">Mi Foto</span>
                        </button>
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileUpload}
                          accept="image/*"
                          className="hidden"
                        />
                      </div>
                    </div>

                    {/* Position Sliders */}
                    <div className="grid grid-cols-2 gap-3 text-[10px] font-sans">
                      <div>
                        <label className="block text-slate-500 font-bold uppercase text-[8px] tracking-wider mb-1">Tamaño Gafas (Escala):</label>
                        <input
                          type="range"
                          min="0.7"
                          max="1.5"
                          step="0.02"
                          value={glassesScale}
                          onChange={(e) => setGlassesScale(parseFloat(e.target.value))}
                          className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-500 font-bold uppercase text-[8px] tracking-wider mb-1">Ajuste Altura (Y):</label>
                        <input
                          type="range"
                          min="-80"
                          max="80"
                          step="1"
                          value={glassesYOffset}
                          onChange={(e) => setGlassesYOffset(parseInt(e.target.value))}
                          className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-500 font-bold uppercase text-[8px] tracking-wider mb-1">Ajuste Horizontal (X):</label>
                        <input
                          type="range"
                          min="-40"
                          max="40"
                          step="1"
                          value={glassesXOffset}
                          onChange={(e) => setGlassesXOffset(parseInt(e.target.value))}
                          className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                        />
                      </div>

                      {/* Custom colors overriding */}
                      <div>
                        <label className="block text-slate-500 font-bold uppercase text-[8px] tracking-wider mb-1">Color de Varilla:</label>
                        <div className="flex gap-1.5 pt-0.5">
                          {[
                            { hex: "", name: "Default" },
                            { hex: "#000000", name: "Negro" },
                            { hex: "#d97706", name: "Oro" },
                            { hex: "#1e3a8a", name: "Azul" },
                            { hex: "#b91c1c", name: "Rojo" }
                          ].map((col, cIdx) => (
                            <button
                              key={cIdx}
                              onClick={() => setGlassesColorOverride(col.hex)}
                              className={`w-4.5 h-4.5 rounded-full border border-slate-300 shadow-3xs transition-all ${
                                glassesColorOverride === col.hex ? "ring-2 ring-teal-500 scale-110" : "hover:scale-105"
                              }`}
                              style={{
                                background: col.hex ? col.hex : "linear-gradient(45deg, #0f172a, #64748b)"
                              }}
                              title={col.name}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Frame tech detail specs info */}
                  <div className="text-[11px] text-slate-600 border-t border-slate-100 pt-3 flex flex-col gap-1 font-sans">
                    <div>
                      <strong className="text-slate-900 font-semibold block">Especificaciones Técnicas:</strong>
                      <p className="text-slate-400 text-[10px]">{selectedFrame.description}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-2 border-t border-slate-50 pt-2 text-[10px] font-mono">
                      <div>
                        <span className="text-slate-400 block uppercase text-[8px] font-bold">Dimensiones:</span>
                        <strong className="text-slate-800 font-bold block">{selectedFrame.dimensions}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400 block uppercase text-[8px] font-bold">Material de Fabricación:</span>
                        <strong className="text-slate-800 font-bold block">{selectedFrame.material}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

        {/* ==================== TAB 3: AGENDAR CITA MÉDICA ==================== */}
        {activeTab === "citas" && (
          <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
            {/* Header section */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm text-center space-y-2">
              <span className="text-[#0f766e] font-mono text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-teal-50 rounded-full border border-teal-100">
                SISTEMA CLÍNICO DE AGENDAMIENTO AUTOMATIZADO
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 font-display tracking-tight pt-1">
                Agenda tu Consulta de Optometría
              </h2>
              <p className="text-slate-500 text-xs max-w-xl mx-auto">
                Reserve en línea su examen computarizado completo en Apartadó en menos de 30 segundos. Recibirá confirmación automática por WhatsApp y e-mail con el Dr. Escorcia.
              </p>
            </div>

            {/* INTERACTIVE APPOINTMENT FORM STEPS */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-md">
              {/* Stepper indicators header */}
              <div className="flex justify-between items-center border-b border-slate-100 pb-5 mb-6 text-xs font-sans">
                {[
                  { step: 1, label: "Elegir Servicio" },
                  { step: 2, label: "Fecha y Hora" },
                  { step: 3, label: "Datos de Paciente" },
                  { step: 4, label: "Ticket Confirmación" }
                ].map((s) => (
                  <div key={s.step} className="flex items-center gap-2">
                    <div
                      className={`w-6.5 h-6.5 rounded-full flex items-center justify-center font-bold text-[10px] font-mono ${
                        appointmentStep === s.step
                          ? "bg-[#0f172a] text-white"
                          : appointmentStep > s.step
                          ? "bg-teal-600 text-white"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {appointmentStep > s.step ? <Check className="w-3.5 h-3.5" /> : s.step}
                    </div>
                    <span
                      className={`hidden sm:inline font-semibold ${
                        appointmentStep === s.step ? "text-slate-900 font-bold" : "text-slate-400"
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* STEP 1: CHOOSE SERVICE & DOCTOR */}
              {appointmentStep === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <label className="block text-slate-800 font-bold text-xs uppercase tracking-wider mb-3">
                      1. Seleccione el Tipo de Consulta Médica:
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        {
                          title: "Examen de Optometría Computarizado",
                          desc: "Examen completo de agudeza visual, fondo de ojo y fórmula de gafas por refractometría automatizada digital.",
                          duration: "30 Minutos",
                          price: "Incluido por compra de montura"
                        },
                        {
                          title: "Consulta de Lentes de Contacto y Adaptación",
                          desc: "Valoración de curvatura corneal (queratometría) para la adaptación y entrenamiento de lentes blandos o rígidos.",
                          duration: "45 Minutos",
                          price: "$60,000 COP"
                        },
                        {
                          title: "Valoración Especializada Pediátrica",
                          desc: "Consulta enfocada en el desarrollo visual de niños, control de estrabismo latente y terapia visual lúdica.",
                          duration: "40 Minutos",
                          price: "$50,000 COP"
                        },
                        {
                          title: "Control Visual de Seguimiento Anual",
                          desc: "Control preventivo rápido para evaluar cambios en la fórmula médica tras 12 meses de su último examen.",
                          duration: "20 Minutos",
                          price: "Incluido por compra de montura"
                        }
                      ].map((service, idx) => {
                        const isChosen = selectedService === service.title;
                        return (
                          <div
                            key={idx}
                            onClick={() => {
                              setSelectedService(service.title);
                              speakText(`Seleccionado servicio: ${service.title}`);
                            }}
                            className={`p-4 border rounded-2xl cursor-pointer transition-all duration-150 ${
                              isChosen ? "border-[#0f766e] bg-teal-50/10 shadow-3xs ring-1 ring-[#0f766e]" : "border-slate-200 hover:border-slate-300"
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <h4 className="font-bold text-xs text-slate-900 font-sans tracking-tight">{service.title}</h4>
                              {isChosen && <div className="w-4.5 h-4.5 rounded-full bg-[#0f766e] text-white flex items-center justify-center text-[10px]"><Check className="w-3 h-3" /></div>}
                            </div>
                            <p className="text-[10px] text-slate-400 mt-1 leading-normal">{service.desc}</p>
                            <div className="border-t border-slate-50 pt-2.5 mt-3 flex justify-between text-[9px] font-mono font-bold text-slate-500 uppercase">
                              <span>⏱ {service.duration}</span>
                              <span className="text-[#d97706]">{service.price}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-800 font-bold text-xs uppercase tracking-wider mb-3">
                      2. Seleccione el Profesional Médico:
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {DOCTORS.map((doc, idx) => {
                        const isChosen = selectedDoctor === doc.name;
                        return (
                          <div
                            key={idx}
                            onClick={() => {
                              setSelectedDoctor(doc.name);
                              speakText(`Seleccionado especialista: ${doc.name}`);
                            }}
                            className={`p-4 border rounded-2xl cursor-pointer transition-all flex items-center gap-3.5 ${
                              isChosen ? "border-[#0f766e] bg-teal-50/10 ring-1 ring-[#0f766e]" : "border-slate-200 hover:border-slate-300"
                            }`}
                          >
                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 border border-slate-200">
                              <User className="w-5 h-5" />
                            </div>
                            <div>
                              <strong className="text-xs text-slate-900 block font-bold">{doc.name}</strong>
                              <span className="text-[10px] text-slate-400 block font-medium">{doc.specialty}</span>
                              <span className="text-[9px] text-slate-300 block font-mono font-bold">{doc.reg}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => setAppointmentStep(2)}
                      className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all shadow-md inline-flex items-center gap-1.5"
                    >
                      <span>Siguiente: Fecha y Hora</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: SELECT DATE & TIME */}
              {appointmentStep === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Mock Calendar */}
                    <div>
                      <label className="block text-slate-800 font-bold text-xs uppercase tracking-wider mb-3">
                        Seleccione Fecha de Cita (Julio 2026):
                      </label>
                      <div className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50">
                        <div className="flex justify-between items-center text-xs font-bold border-b border-slate-100 pb-2.5 mb-3 font-display">
                          <span>Julio de 2026</span>
                          <span className="text-slate-400">Sede Apartadó</span>
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-mono">
                          {["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"].map((d, i) => (
                            <span key={i} className="text-slate-400 font-bold py-1">{d}</span>
                          ))}
                          
                          {/* Blank padding for calendar start */}
                          {Array.from({ length: 2 }).map((_, i) => (
                            <span key={i} className="py-2 opacity-0">.</span>
                          ))}

                          {/* Days 1 to 15 */}
                          {Array.from({ length: 15 }).map((_, i) => {
                            const dayNum = i + 1;
                            const dateStr = `2026-07-${dayNum < 10 ? `0${dayNum}` : dayNum}`;
                            const isChosen = selectedDate === dateStr;
                            const isWeekend = dayNum === 5 || dayNum === 12; // Sunday mock disabled

                            return (
                              <button
                                key={i}
                                disabled={isWeekend}
                                onClick={() => {
                                  setSelectedDate(dateStr);
                                  speakText(`Seleccionada fecha: ${dayNum} de Julio de 2026`);
                                }}
                                className={`py-2 rounded-lg font-bold transition-all border ${
                                  isChosen
                                    ? "bg-slate-900 text-white border-slate-900"
                                    : isWeekend
                                    ? "bg-slate-100 text-slate-300 border-transparent cursor-not-allowed"
                                    : "bg-white text-slate-700 border-slate-100 hover:border-slate-300 cursor-pointer"
                                }`}
                              >
                                {dayNum}
                              </button>
                            );
                          })}
                        </div>
                        <div className="text-[9px] text-slate-400 mt-3 flex items-center gap-1">
                          <Info className="w-3 h-3 text-amber-500" />
                          <span>Los domingos la sede física permanece cerrada.</span>
                        </div>
                      </div>
                    </div>

                    {/* Time slots */}
                    <div>
                      <label className="block text-slate-800 font-bold text-xs uppercase tracking-wider mb-3">
                        Horarios Disponibles para {selectedDate}:
                      </label>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        {[
                          "08:00 AM",
                          "08:40 AM",
                          "09:30 AM",
                          "10:15 AM",
                          "11:00 AM",
                          "02:00 PM",
                          "03:00 PM",
                          "04:00 PM",
                          "04:40 PM"
                        ].map((time, idx) => {
                          const isChosen = selectedTime === time;
                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                setSelectedTime(time);
                                speakText(`Seleccionado horario: ${time}`);
                              }}
                              className={`py-2 px-3 border rounded-xl font-bold font-mono transition-all text-center cursor-pointer ${
                                isChosen
                                  ? "bg-teal-600 text-white border-teal-600 shadow-sm"
                                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                              }`}
                            >
                              ⏱ {time}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-between">
                    <button
                      onClick={() => setAppointmentStep(1)}
                      className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition-all inline-flex items-center gap-1.5"
                    >
                      <span>Volver</span>
                    </button>
                    <button
                      onClick={() => setAppointmentStep(3)}
                      className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all shadow-md inline-flex items-center gap-1.5"
                    >
                      <span>Siguiente: Datos de Paciente</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: PATIENT CONTACT DATA */}
              {appointmentStep === 3 && (
                <form onSubmit={handleBookAppointment} className="space-y-6 animate-fade-in">
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-[11px] text-slate-500 font-sans space-y-1.5">
                    <span className="font-bold uppercase font-mono block text-[#0f766e] text-[9px]">Resumen de Selección:</span>
                    <p>👨‍⚕️ <strong>Médico:</strong> {selectedDoctor}</p>
                    <p>🩺 <strong>Servicio:</strong> {selectedService}</p>
                    <p>📅 <strong>Fecha y Hora:</strong> {selectedDate} a las {selectedTime}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                    <div className="space-y-1.5">
                      <label className="block text-slate-700 font-bold">Nombre Completo del Paciente *</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          placeholder="Ej: José Gregoria Urdaneta"
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          className="w-full text-xs pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-slate-900"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-slate-700 font-bold">Documento de Identificación (Cédula) *</label>
                      <div className="relative">
                        <FileText className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          placeholder="Ej: CC 1.100.222.333"
                          value={patientId}
                          onChange={(e) => setPatientId(e.target.value)}
                          className="w-full text-xs pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-slate-900"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-slate-700 font-bold">Número de Teléfono / WhatsApp *</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          placeholder="Ej: +57 312 456 7890"
                          value={patientPhone}
                          onChange={(e) => setPatientPhone(e.target.value)}
                          className="w-full text-xs pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-slate-900"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-slate-700 font-bold">Correo Electrónico</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          placeholder="Ej: correo@ejemplo.com"
                          value={patientEmail}
                          onChange={(e) => setPatientEmail(e.target.value)}
                          className="w-full text-xs pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-slate-900"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setAppointmentStep(2)}
                      className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition-all"
                    >
                      <span>Volver</span>
                    </button>
                    <button
                      type="submit"
                      id="schedule-appointment-submit-btn"
                      className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-xl transition-all shadow-md inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-300 animate-pulse" />
                      <span>Confirmar y Reservar Cita</span>
                    </button>
                  </div>
                </form>
              )}

              {/* STEP 4: SUCCESS CONFIRMATION TICKET */}
              {appointmentStep === 4 && (
                <div className="space-y-8 text-center py-6 animate-fade-in">
                  <div className="w-14 h-14 bg-teal-100 text-teal-800 rounded-full flex items-center justify-center mx-auto shadow-sm border border-teal-200">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900 font-display">¡Tu cita clínica ha sido reservada con éxito!</h3>
                    <p className="text-slate-500 text-xs max-w-md mx-auto">
                      Se ha generado tu ficha médica y enviado un recordatorio de agendamiento automático por correo. Te esperamos puntualmente en nuestra sede.
                    </p>
                  </div>

                  {/* HIGH FIDELITY MEDICAL APPOINTMENT TICKET */}
                  <div className="max-w-md mx-auto bg-slate-50 border border-slate-200/80 rounded-2xl p-6 text-left relative overflow-hidden font-sans">
                    <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-28 h-28 rounded-full bg-slate-100 opacity-60 pointer-events-none" />
                    
                    <div className="flex justify-between items-baseline border-b border-slate-200/50 pb-3.5 mb-4">
                      <div>
                        <span className="text-[8px] font-extrabold uppercase font-mono text-slate-400 block">Identificador de Cita</span>
                        <strong className="text-sm font-bold font-mono text-slate-900 block">OE-9921-2026</strong>
                      </div>
                      <span className="bg-teal-100 text-teal-800 text-[9px] font-bold font-mono px-2 py-0.5 rounded border border-teal-200/30 uppercase">
                        Confirmado
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <span className="text-slate-400 text-[9px] block uppercase font-bold tracking-wider">Paciente:</span>
                        <strong className="text-slate-800 font-bold block">{patientName || "Paciente Registrado"}</strong>
                        <span className="text-slate-400 text-[10px] block font-mono">{patientId || "Cédula No Registrada"}</span>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-slate-400 text-[9px] block uppercase font-bold tracking-wider">Fecha de Consulta:</span>
                          <strong className="text-slate-800 font-bold block">{selectedDate}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 text-[9px] block uppercase font-bold tracking-wider">Hora Clínicia:</span>
                          <strong className="text-slate-800 font-bold block">{selectedTime}</strong>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-slate-400 text-[9px] block uppercase font-bold tracking-wider">Profesional a Cargo:</span>
                          <strong className="text-slate-800 font-bold block">{selectedDoctor}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 text-[9px] block uppercase font-bold tracking-wider">Ubicación / Consultorio:</span>
                          <strong className="text-slate-800 font-bold block">Consultorio 1 (Piso 1)</strong>
                        </div>
                      </div>

                      <div className="border-t border-slate-200/50 pt-3 flex justify-between items-center mt-4">
                        <div>
                          <span className="text-slate-400 text-[9px] block uppercase font-bold tracking-wider">Sede Física:</span>
                          <span className="text-slate-600 block text-[10px]">Centro Profesional de Urabá, Apartadó</span>
                        </div>
                        {/* Mock mini barcode */}
                        <div className="flex flex-col items-end">
                          <div className="w-16 h-6 bg-slate-900 flex gap-0.5 p-0.5 items-stretch rounded-xs">
                            <span className="w-1 bg-white"></span>
                            <span className="w-0.5 bg-white"></span>
                            <span className="w-1.5 bg-white"></span>
                            <span className="w-0.5 bg-white"></span>
                            <span className="w-1 bg-white"></span>
                            <span className="w-2 bg-white"></span>
                            <span className="w-0.5 bg-white"></span>
                          </div>
                          <span className="text-[7px] text-slate-400 font-mono mt-0.5">OE-SECURE</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions buttons */}
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        setShowWhatsappMock(true);
                        speakText("Abriendo simulador de WhatsApp.");
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition-all shadow-md inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-100" />
                      <span>Simular Confirmación WhatsApp</span>
                    </button>

                    <button
                      onClick={() => {
                        setAppointmentStep(1);
                        setIsBooked(false);
                        setPatientName("");
                        setPatientId("");
                        setPatientPhone("");
                        setPatientEmail("");
                        speakText("Creando nueva reserva.");
                      }}
                      className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition-all cursor-pointer"
                    >
                      <span>Agendar Otra Cita</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* MOCK WHATSAPP CONTAINER MODAL */}
            {showWhatsappMock && (
              <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
                <div className="w-full max-w-md bg-emerald-950 border border-emerald-800 rounded-3xl shadow-2xl overflow-hidden text-white font-sans animate-scale-up">
                  {/* Whatsapp chat top bar */}
                  <div className="bg-emerald-900 p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#0f766e] flex items-center justify-center text-white border border-teal-500/20">
                        <Glasses className="w-4.5 h-4.5 text-white" />
                      </div>
                      <div>
                        <strong className="text-sm font-bold block">👓 Óptica Escorcia (Bot Oficial)</strong>
                        <span className="text-[10px] text-emerald-300 block">● en línea / Cuenta verificada</span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => setShowWhatsappMock(false)}
                      className="p-1 hover:bg-emerald-800/40 rounded text-emerald-200 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Chat messages */}
                  <div className="p-4 bg-[#efeae2] space-y-4 min-h-[250px] flex flex-col justify-end text-slate-800 text-xs relative">
                    <div className="absolute inset-0 opacity-5 bg-repeat pointer-events-none" style={{ backgroundImage: `url('https://web.whatsapp.com/img/bg-chat-tile-dark_a4be512e6e95b057d45553b96b4a6485.png')` }} />
                    
                    {/* Timestamp bubble */}
                    <div className="bg-slate-200/80 text-slate-500 text-[9px] font-mono px-2 py-0.5 rounded-full mx-auto self-center">
                      HOY
                    </div>

                    {/* Bot Message */}
                    <div className="bg-white rounded-xl rounded-tl-none p-3 shadow-3xs max-w-[85%] self-start relative border border-slate-100">
                      <p className="font-sans leading-relaxed">
                        ¡Hola <strong>{patientName || "Paciente"}</strong>! 🌟 Te confirmamos que tu cita de optometría computarizada en <strong>Óptica Escorcia</strong> ha sido agendada con éxito.
                      </p>
                      <div className="bg-slate-50 border border-slate-100 rounded-lg p-2.5 mt-2.5 font-mono text-[10px] text-slate-600 space-y-1">
                        <p>👤 <strong>Paciente:</strong> {patientName || "José Gregoria"}</p>
                        <p>📅 <strong>Fecha:</strong> {selectedDate}</p>
                        <p>⏱ <strong>Hora:</strong> {selectedTime}</p>
                        <p>👨‍⚕️ <strong>Médico:</strong> {selectedDoctor}</p>
                        <p>📍 <strong>Dirección:</strong> Centro Profesional de Urabá, Apartadó</p>
                      </div>
                      <p className="mt-2.5 leading-relaxed text-[11px]">
                        Por favor recuerde llegar 10 minutos antes y traer su documento de identidad. Si desea cancelar o reprogramar, responda a este mensaje con la palabra <strong>CANCELAR</strong>. ¡Feliz día!
                      </p>
                      <span className="text-[8px] text-slate-400 float-right mt-1 font-mono">09:08 AM ✓✓</span>
                    </div>
                  </div>

                  {/* Footer message action */}
                  <div className="bg-emerald-950 p-3.5 text-center text-xs border-t border-emerald-900/50">
                    <button
                      onClick={() => setShowWhatsappMock(false)}
                      className="bg-[#0f766e] hover:bg-[#0d5e58] text-white font-bold text-[10px] uppercase tracking-wider px-4 py-2 rounded-lg transition-all"
                    >
                      Entendido / Cerrar Chat
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 4: SEDE Y NOSOTROS ==================== */}
        {activeTab === "nosotros" && (
          <div className="space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="text-[#0f766e] font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-teal-50 rounded-full border border-teal-100">
                  SEDE FÍSICA Y CENTRO OPERATIVO
                </span>
                <h2 className="text-2xl font-bold text-slate-900 font-display">Óptica Escorcia en Apartadó (Urabá)</h2>
                <p className="text-slate-500 text-xs max-w-xl">
                  Estamos ubicados estratégicamente en el corazón médico y profesional de Apartadó, Antioquia. Brindamos servicios clínicos de excelencia con los mejores profesionales oftálmicos de la subregión de Urabá.
                </p>
              </div>

              <div className="flex gap-2">
                <a
                  href="tel:+573124567890"
                  className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-3xs transition-all"
                  onMouseEnter={() => speakText("Llamar por teléfono")}
                >
                  <PhoneCall className="w-3.5 h-3.5 text-teal-600" />
                  <span>Llamar Sede</span>
                </a>
              </div>
            </div>

            {/* Grid details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left text Column */}
              <div className="lg:col-span-5 space-y-6">
                {/* Location details card */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4 text-xs font-sans">
                  <h3 className="font-bold text-sm text-slate-900 font-display flex items-center gap-2">
                    <Info className="w-4.5 h-4.5 text-[#0f766e]" />
                    <span>Información de Contacto</span>
                  </h3>

                  <ul className="space-y-3 text-slate-600 leading-relaxed">
                    <li className="flex gap-2.5 items-start">
                      <MapPin className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong>Dirección Física:</strong>
                        <p className="text-slate-500">Calle 100 #98-45, Centro Profesional de Urabá, Apartadó, Antioquia.</p>
                      </div>
                    </li>
                    <li className="flex gap-2.5 items-start">
                      <Clock3 className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong>Horario de Atención:</strong>
                        <p className="text-slate-500">Lunes a Viernes: 08:00 AM – 12:00 M y 02:00 PM – 06:00 PM</p>
                        <p className="text-slate-500">Sábado: 08:00 AM – 01:00 PM</p>
                      </div>
                    </li>
                    <li className="flex gap-2.5 items-start">
                      <PhoneCall className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong>Teléfono / WhatsApp de Reserva:</strong>
                        <p className="text-slate-500">+57 312 456 7890 / +57 300 111 2233</p>
                      </div>
                    </li>
                    <li className="flex gap-2.5 items-start">
                      <Mail className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <strong>E-mail de Consultas:</strong>
                        <p className="text-slate-500">contacto@opticaescorcia.com</p>
                      </div>
                    </li>
                  </ul>
                </div>

                {/* Team Credentials Card */}
                <div className="bg-[#0f172a] text-white rounded-2xl p-6 shadow-md space-y-4">
                  <h3 className="font-bold text-sm font-display flex items-center gap-2 text-white">
                    <Award className="w-4.5 h-4.5 text-amber-400" />
                    <span>Nuestra Credencial Médica</span>
                  </h3>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    Óptica Escorcia opera bajo el estricto cumplimiento de las normas de la Seccional de Salud de Antioquia. Todos nuestros lentes cuentan con laboratorio certificado ISO 9001 y filtros de protección ultravioleta garantizados.
                  </p>
                  <div className="border-t border-slate-800 pt-3 text-[10px] text-slate-400 flex flex-col gap-1">
                    <span>• Clínicamente Habilitados</span>
                    <span>• Profesionales Universitarios Certificados</span>
                    <span>• Distribuidor Oficial Marcas Importadas</span>
                  </div>
                </div>
              </div>

              {/* Right Mock Map Column */}
              <div className="lg:col-span-7">
                <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-md flex flex-col h-full justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 font-bold block mb-3 uppercase">MOCK GEORREFERENCIADO DE UBICACIÓN</span>
                    
                    {/* Simulated Map */}
                    <div className="relative bg-slate-100 border border-slate-200 rounded-2xl w-full h-80 overflow-hidden flex items-center justify-center text-slate-400 font-sans">
                      {/* Grid representation */}
                      <div className="absolute inset-0 opacity-10 bg-grid-slate-700 bg-repeat pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, #0f172a 1px, transparent 1px)`, backgroundSize: "20px 20px" }} />
                      
                      {/* Mock Streets Vectors */}
                      <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute left-[30%] top-0 bottom-0 w-3 bg-slate-200/80" />
                        <div className="absolute left-0 right-0 top-[40%] h-3 bg-slate-200/80" />
                        <div className="absolute left-0 right-0 top-[70%] h-3.5 bg-slate-200/80" />
                        {/* River Representation */}
                        <div className="absolute left-0 right-0 top-[10%] h-12 bg-sky-100/40 rotate-1" />
                      </div>

                      {/* Map Pin Marker for Optica Escorcia */}
                      <div className="absolute left-[30%] top-[40%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10 animate-pulse">
                        <div className="bg-[#0f172a] text-white border-2 border-teal-400 p-2.5 rounded-xl shadow-lg flex items-center gap-1.5 text-xs">
                          <Glasses className="w-4 h-4 text-amber-300" />
                          <div className="text-left leading-none">
                            <strong className="block font-bold font-sans text-[10px]">Óptica Escorcia</strong>
                            <span className="text-[8px] text-slate-300">Centro Prof. Urabá</span>
                          </div>
                        </div>
                        <div className="w-3 h-3 bg-[#0f172a] border-b-2 border-r-2 border-teal-400 rotate-45 -mt-1.5" />
                      </div>

                      {/* Map actions */}
                      <div className="absolute bottom-3 left-3 bg-black/75 text-white text-[9px] px-2 py-1 rounded font-mono">
                        Apartadó, Antioquia (Centro Urbano)
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-slate-500 border-t border-slate-100 pt-3 mt-4 flex justify-between items-center leading-normal">
                    <p className="max-w-md">
                      📍 Estamos a solo una cuadra del Parque Principal de Apartadó, frente a los locales de comercio bancario de la Avenida Principal.
                    </p>
                    <button
                      onClick={() => showToast("Simulando GPS: Abriendo ruta a Óptica Escorcia en Google Maps...", "info")}
                      className="bg-slate-900 text-white font-bold text-[10px] uppercase tracking-wider py-2 px-3 rounded-xl hover:bg-slate-800 transition-all flex items-center gap-1 cursor-pointer flex-shrink-0"
                    >
                      <Map className="w-3.5 h-3.5 text-teal-400" />
                      <span>Cómo Llegar</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 5: BLOG SALUD VISUAL ==================== */}
        {activeTab === "blog" && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            {/* Header */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm text-center space-y-2">
              <span className="text-[#0f766e] font-mono text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 bg-teal-50 rounded-full border border-teal-100">
                PORTAL EDUCACIONAL Y COGNITIVO URABÁ
              </span>
              <h2 className="text-2xl font-bold text-slate-900 font-display">Consejos Médicos y de Cuidado de Ojos</h2>
              <p className="text-slate-500 text-xs max-w-lg mx-auto font-sans">
                Artículos escritos y avalados por nuestros optómetras clínicos sobre fatiga visual digital, corrección correctiva pediátrica, y novedades de estilo.
              </p>
            </div>

            {/* INTERACTIVE EYE STRAIN DIAGNOSTIC TEST */}
            <EyeStrainTest 
              onGoToBooking={() => {
                setActiveTab("citas");
                speakText("Abriendo el formulario de agendamiento médico.");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />

            {/* Articles list */}
            <div className="space-y-6">
              {[
                {
                  id: 1,
                  title: "Fatiga visual digital por pantallas en el teletrabajo",
                  author: "Dr. Carlos Escorcia",
                  date: "Julio de 2026",
                  preview: "Con el auge del trabajo informático en la zona de Apartadó y Urabá, los síntomas de sequedad ocular, dolores de cabeza recurrentes y fatiga extrema han aumentado en un 70%...",
                  content: `El uso prolongado de computadores, tabletas y teléfonos celulares somete a nuestros músculos oculares a un esfuerzo de acomodación constante para enfocar de cerca. Además, el brillo azul de alta energía que emiten las luces LED puede alterar nuestros ciclos circadianos de sueño.

### 5 Recomendaciones de Óptica Escorcia contra la Fatiga Visual:
1. **La Regla 20-20-20:** Cada 20 minutos de pantalla, fije la mirada en un punto a 20 pies de distancia (unos 6 metros) durante 20 segundos para relajar los músculos ciliares.
2. **Tratamiento Blue-Cut de Lentes:** Utilice monturas con lentes oftálmicas que incorporen bloqueador de luz azul nociva.
3. **Pestañeo Frecuente:** Al fijar la vista en pantallas reducimos el parpadeo de forma involuntaria de 15 a 5 parpadeos por minuto, lo que deseca la córnea. Fuercé el parpadeo de forma consciente.
4. **Iluminación de Entorno:** Nunca use su teléfono inteligente a oscuras antes de dormir; la luz ambiental debe estar equilibrada con el brillo de la pantalla.
5. **Examen Clínico Anual:** Evalúe si requiere una pequeña adición de fórmula médica antirreflejo para su labor diaria de oficina.`,
                  category: "Salud Digital",
                  readingTime: "5 Minutos"
                },
                {
                  id: 2,
                  title: "Optometría Pediátrica: 5 señales de alerta en niños",
                  author: "Dra. Luz Marina Gómez",
                  date: "Junio de 2026",
                  preview: "Muchos problemas de rendimiento escolar y dolores de cabeza en los niños de Urabá no se deben a falta de atención, sino a dificultades de enfoque refractivo no diagnosticados...",
                  content: `El 80% del aprendizaje en la etapa escolar primaria se asimila a través del canal visual. Un niño que no ve el tablero de clases con total nitidez tendrá dificultades extremas de concentración, lectura fluida y fatiga mental que afectará sus notas escolares de forma directa.

### 5 Señales de Alerta de que su hijo necesita gafas:
1. **Guiña o cierra un ojo** para enfocar objetos lejanos como la televisión o carteles de la calle.
2. **Se acerca demasiado a los libros** u hojas para escribir o dibujar.
3. **Se frota constantemente los ojos** con las manos de forma enrojecida e irritada.
4. **Presenta lagrimeo constante** ante esfuerzos de fijación en computador o tareas.
5. **Tuerce o inclina levemente la cabeza** de forma compensatoria para enfocar mejor con su ojo dominante.

Se recomienda realizar el primer tamizaje visual clínico de optometría a los 3 años de edad, y posteriormente controles anuales antes de comenzar la temporada escolar en Urabá.`,
                  category: "Optometría Pediátrica",
                  readingTime: "4 Minutos"
                }
              ].map((art) => {
                const isExpanded = expandedArticle === art.id;
                return (
                  <div key={art.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs text-xs font-sans space-y-4">
                    <div className="flex justify-between items-baseline">
                      <span className="bg-teal-100 text-teal-800 text-[9px] font-mono px-2 py-0.5 rounded font-bold uppercase">
                        {art.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        ⏰ Lectura de {art.readingTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 font-display">{art.title}</h3>
                    
                    <div className="text-slate-500 font-mono text-[10px]">
                      Por: <strong>{art.author}</strong> • Publicado: {art.date}
                    </div>

                    <div className="text-slate-600 leading-relaxed">
                      {isExpanded ? (
                        <div className="whitespace-pre-wrap space-y-3">
                          {art.content}
                        </div>
                      ) : (
                        <p>{art.preview}</p>
                      )}
                    </div>

                    <div className="pt-2 flex justify-between items-center">
                      <button
                        onClick={() => {
                          setExpandedArticle(isExpanded ? null : art.id);
                          speakText(isExpanded ? "Cerrando artículo" : `Leyendo artículo: ${art.title}`);
                        }}
                        className="text-[11px] text-[#0f766e] font-bold uppercase tracking-wider flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <span>{isExpanded ? "Cerrar Lectura" : "Seguir Leyendo"}</span>
                        <ChevronRight className={`w-4.5 h-4.5 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                      </button>

                      {isExpanded && screenReaderActive && (
                        <button
                          onClick={() => speakText(art.content)}
                          className="bg-slate-100 text-slate-800 p-2 rounded-xl text-[10px] font-bold flex items-center gap-1 hover:bg-slate-200 transition-all"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Escuchar Artículo</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* COMPONENT FOOTER */}
      <footer className="bg-[#0f172a] text-white border-t border-slate-800 py-10 mt-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-sans">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Glasses className="w-5 h-5 text-teal-400" />
              <strong className="text-sm font-bold tracking-widest font-display">ÓPTICA ESCORCIA</strong>
            </div>
            <p className="text-slate-400 leading-relaxed">
              La clínica visual de confianza en Urabá. Lentes premium, exámenes clínicos de optometría con tecnología digital de última generación, y catálogo de monturas de lujo importadas.
            </p>
          </div>

          <div className="space-y-4">
            <strong className="text-sm font-bold tracking-wider font-display text-white">NUESTRAS GARANTÍAS</strong>
            <ul className="space-y-2 text-slate-400">
              <li>• Sello Oficial de Originalidad de Marcas</li>
              <li>• Garantía de Adaptación Clínica (SLA 30 Días)</li>
              <li>• Laboratorio Certificado e Higienizado</li>
              <li>• Ajustes de Montura Gratis de por vida</li>
            </ul>
          </div>

          <div className="space-y-4">
            <strong className="text-sm font-bold tracking-wider font-display text-white">ÓPTICA ESCORCIA DIGITAL</strong>
            <p className="text-slate-400 leading-relaxed">
              Esta plataforma es el resultado de la transformación digital de Óptica Escorcia elaborada por Sinergia Agencia Creativa en Apartadó.
            </p>
            <div className="text-[10px] text-slate-500 font-mono">
              Operando bajo estándares WCAG 2.2 AA de Accesibilidad Web.
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-slate-800 mt-8 pt-6 text-center text-slate-500 text-[10px] font-mono">
          Óptica Escorcia Apartadó © 2026. Todos los derechos reservados. Consultoría Tecnológica por Sinergia Creativa S.A.
        </div>
      </footer>

      {/* Toast Notification HUD */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 max-w-sm bg-slate-900/95 border border-slate-700/80 backdrop-blur-md rounded-2xl p-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center gap-3 animate-fade-in transition-all">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
            toast.type === "success" 
              ? "bg-emerald-500/20 text-emerald-400" 
              : toast.type === "error" 
                ? "bg-red-500/20 text-red-400" 
                : "bg-teal-500/20 text-teal-400"
          }`}>
            {toast.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 animate-bounce" />
            ) : toast.type === "error" ? (
              <AlertTriangle className="w-5 h-5" />
            ) : (
              <Sparkles className="w-5 h-5 animate-pulse" />
            )}
          </div>
          <p className="text-white text-xs font-medium leading-snug">{toast.message}</p>
        </div>
      )}
    </div>
  );
}
