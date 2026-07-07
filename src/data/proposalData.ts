import { BuyerPersona, Competitor, SWOTItem, GanttTask, CostItem, Chapter } from "../types";

export const CHAPTERS: Chapter[] = [
  { id: 1, title: "1. Portada Profesional", iconName: "FileText", summary: "Carátula oficial del expediente técnico presentado por Sinergia.", group: "Fase 1: Inicial y Estrategia" },
  { id: 2, title: "2. Carta de Presentación", iconName: "MailOpen", summary: "Carta ejecutiva dirigida a la gerencia de Óptica Escorcia.", group: "Fase 1: Inicial y Estrategia" },
  { id: 3, title: "3. Índice Dinámico", iconName: "ListOrdered", summary: "Navegador estructural interactivo de los 34 capítulos.", group: "Fase 1: Inicial y Estrategia" },
  { id: 4, title: "4. Introducción", iconName: "BookOpen", summary: "Marco de referencia del proyecto y rol de Sinergia.", group: "Fase 1: Inicial y Estrategia" },
  { id: 5, title: "5. Resumen Ejecutivo", iconName: "Presentation", summary: "Síntesis gerencial con el retorno de inversión y valor del proyecto.", group: "Fase 1: Inicial y Estrategia" },
  { id: 6, title: "6. Objetivos del Proyecto", iconName: "Target", summary: "Metas de conversión, velocidad, SEO y posicionamiento en Urabá.", group: "Fase 1: Inicial y Estrategia" },
  { id: 7, title: "7. Diagnóstico Digital y DOFA", iconName: "Activity", summary: "Análisis actual de Óptica Escorcia y matriz DOFA interactiva.", group: "Fase 1: Inicial y Estrategia" },
  { id: 8, title: "8. Investigación del Mercado", iconName: "TrendingUp", summary: "Análisis del sector óptico en Colombia y la subregión de Urabá.", group: "Fase 1: Inicial y Estrategia" },
  { id: 9, title: "9. Benchmark Internacional", iconName: "Globe", summary: "Evaluación de 15 referentes mundiales en retail óptico digital.", group: "Fase 1: Inicial y Estrategia" },
  { id: 10, title: "10. Buyer Persona", iconName: "Users", summary: "Definición detallada de los 5 arquetipos de pacientes y clientes.", group: "Fase 2: UX / UI y Arquitectura" },
  { id: 11, title: "11. Customer Journey Map", iconName: "Compass", summary: "Mapa de experiencia desde el descubrimiento hasta la fidelización.", group: "Fase 2: UX / UI y Arquitectura" },
  { id: 12, title: "12. Arquitectura del Sitio", iconName: "Sitemap", summary: "Sitemap interactivo con la estructura jerárquica de URL.", group: "Fase 2: UX / UI y Arquitectura" },
  { id: 13, title: "13. Arquitectura de Información", iconName: "Layers", summary: "Taxonomía de navegación, filtros de monturas y flujo de reserva.", group: "Fase 2: UX / UI y Arquitectura" },
  { id: 14, title: "14. Wireframes de Estructura", iconName: "Columns3", summary: "Esquemas estructurales y justificaciones de usabilidad de páginas clave.", group: "Fase 2: UX / UI y Arquitectura" },
  { id: 15, title: "15. Diseño UX (Experiencia)", iconName: "HeartHandshake", summary: "Principios de usabilidad, accesibilidad móvil y fricción cero.", group: "Fase 2: UX / UI y Arquitectura" },
  { id: 16, title: "16. Diseño UI (Sistema)", iconName: "Palette", summary: "Guía de estilos: tipografía, colores, espaciados y micro-animaciones.", group: "Fase 2: UX / UI y Arquitectura" },
  { id: 17, title: "17. Diseño de Página de Inicio", iconName: "Home", summary: "Desglose visual y psicológico de la conversión en la Home Page.", group: "Fase 3: Desarrollo y Contenidos" },
  { id: 18, title: "18. Desarrollo de Páginas Internas", iconName: "Files", summary: "Estructura detallada de las secciones de servicios y productos.", group: "Fase 3: Desarrollo y Contenidos" },
  { id: 19, title: "19. Funcionalidades del Sistema", iconName: "Cpu", summary: "Especificaciones de agendamiento, WhatsApp, catálogo y blog.", group: "Fase 3: Desarrollo y Contenidos" },
  { id: 20, title: "20. Arquitectura Técnica", iconName: "Server", summary: "Detalles del servidor cloud, LiteSpeed Caching y Cloudflare.", group: "Fase 4: Infraestructura y SEO" },
  { id: 21, title: "21. Plan SEO Profesional", iconName: "SearchCode", summary: "SEO técnico, On-Page, estructuración local y optimización de velocidad.", group: "Fase 4: Infraestructura y SEO" },
  { id: 22, title: "22. Estrategia de Contenidos", iconName: "Newspaper", summary: "Plan de contenidos educativos sobre salud visual y tendencias.", group: "Fase 4: Infraestructura y SEO" },
  { id: 23, title: "23. Estrategia Comercial y Embudo", iconName: "Megaphone", summary: "Integración con pauta digital (Google, Meta), email y WhatsApp.", group: "Fase 4: Infraestructura y SEO" },
  { id: 24, title: "24. Seguridad Empresarial", iconName: "ShieldAlert", summary: "Protocolos HTTPS, WAF de Cloudflare, protección ante ataques DDoS.", group: "Fase 4: Infraestructura y SEO" },
  { id: 25, title: "25. Accesibilidad WCAG 2.2", iconName: "Eye", summary: "Cumplimiento legal para pacientes con baja visión o daltónicos.", group: "Fase 4: Infraestructura y SEO" },
  { id: 26, title: "26. Cronograma Gantt", iconName: "CalendarDays", summary: "Fases del proyecto distribuidas en un período de 10 semanas.", group: "Fase 5: Operaciones y Cierre" },
  { id: 27, title: "27. Recursos Humanos Sinergia", iconName: "UserCog", summary: "Perfiles asignados al proyecto por Sinergia Agencia Creativa.", group: "Fase 5: Operaciones y Cierre" },
  { id: 28, title: "28. Matriz de Riesgos", iconName: "AlertTriangle", summary: "Análisis y mitigación de retrasos y complejidades técnicas.", group: "Fase 5: Operaciones y Cierre" },
  { id: 29, title: "29. Presupuesto y Costos", iconName: "DollarSign", summary: "Cotizador interactivo del proyecto con fases de pago.", group: "Fase 5: Operaciones y Cierre" },
  { id: 30, title: "30. Plan de Mantenimiento SLA", iconName: "Wrench", summary: "Garantía de uptime, soporte ante fallos y optimizaciones continuas.", group: "Fase 5: Operaciones y Cierre" },
  { id: 31, title: "31. Escalabilidad a Futuro", iconName: "Expand", summary: "Roadmap tecnológico: pasarela de pagos, probador virtual AR.", group: "Fase 5: Operaciones y Cierre" },
  { id: 32, title: "32. Beneficios Esperados", iconName: "Sparkles", summary: "KPIs comerciales, eficiencia operativa y posicionamiento de marca.", group: "Fase 5: Operaciones y Cierre" },
  { id: 33, title: "33. Conclusiones Consultivas", iconName: "Award", summary: "Resumen y dictamen de viabilidad del equipo consultor de Sinergia.", group: "Fase 5: Operaciones y Cierre" },
  { id: 34, title: "34. Anexos y Lista de Chequeo", iconName: "CheckSquare", summary: "Checklist de lanzamiento y glosario de términos técnicos.", group: "Fase 5: Operaciones y Cierre" }
];

export const BUYER_PERSONAS: BuyerPersona[] = [
  {
    id: "sofia",
    name: "Sofía Martínez",
    role: "Profesional Digital Independiente",
    age: 29,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    income: "COP 4.500.000 / mes",
    painPoints: [
      "Sufre de fatiga visual severa por trabajar 10+ horas frente a pantallas.",
      "No tiene tiempo para hacer llamadas telefónicas ni esperar a que le respondan por chat lento.",
      "Le preocupa que las monturas tradicionales no se adapten a su estilo personal moderno."
    ],
    needs: [
      "Lentes con tecnología premium de filtro de luz azul (Blue-cut) que protejan su vista.",
      "Plataforma ágil donde pueda agendar su examen visual en 3 clics con confirmación instantánea.",
      "Catálogo virtual ordenado por estilos y formas de rostro."
    ],
    goals: [
      "Prevenir el cansancio y sequedad visual.",
      "Adquirir gafas que combinen salud visual y estética de vanguardia.",
      "Optimizar su tiempo diario con servicios digitales."
    ],
    digitalBehavior: "Usa activamente Instagram y TikTok para descubrir tendencias. Trabaja en su portátil y agenda todo vía Google Calendar. Prefiere pagar por PSE o tarjeta de crédito.",
    buyingProcess: "Descubre Óptica Escorcia a través de pauta en Instagram. Explora el catálogo web para preseleccionar 3 monturas. Agenda la cita de examen visual por la web. Asiste, compra lentes formulados con filtro azul y montura de marca, y prefiere recibir facturación digital."
  },
  {
    id: "roberto",
    name: "Don Roberto Escudero",
    role: "Pensionado y Agricultor de Urabá",
    age: 67,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    income: "COP 2.100.000 / mes",
    painPoints: [
      "Tiene presbicia avanzada y dificultad para leer letras pequeñas en su teléfono.",
      "Le asustan los sitios web complejos y teme hacer 'clics equivocados'.",
      "Requiere transporte para movilizarse al casco urbano de Apartadó."
    ],
    needs: [
      "Lentes progresivos de alta calidad que le permitan ver bien de cerca y de lejos.",
      "Sitio web con tipografía grande, alto contraste y un botón de WhatsApp directo visible en todo momento.",
      "Ubicación de la óptica fácil de encontrar en Google Maps con puntos de referencia."
    ],
    goals: [
      "Recuperar la comodidad para leer la Biblia, su celular y trabajar en su finca.",
      "Recibir una atención médica visual cálida, paciente y altamente profesional.",
      "Evitar dolores de cabeza causados por gafas desactualizadas."
    ],
    digitalBehavior: "Usa WhatsApp para comunicarse con su familia. Consume videos en Facebook. Raras veces navega en la web si no es guiado por un familiar.",
    buyingProcess: "Su hija busca 'mejor óptica en Apartadó' en Google. Encuentra la web de Óptica Escorcia, revisa las excelentes opiniones de Google Maps mostradas en el sitio, y le da clic al botón flotante de WhatsApp para agendar una cita para su padre. Don Roberto asiste acompañado y realiza la compra presencial."
  },
  {
    id: "camila",
    name: "Camila Restrepo",
    role: "Estudiante de Administración de Empresas",
    age: 21,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    income: "COP 800.000 / mes (Mesada/Trabajo parcial)",
    painPoints: [
      "Presupuesto limitado pero alta exigencia estética.",
      "Percibe los exámenes de la vista como aburridos y excesivamente 'médicos'.",
      "Le cuesta decidir qué montura le queda mejor sin pedir opinión a sus amigas."
    ],
    needs: [
      "Monturas económicas pero alineadas con las tendencias mundiales de moda (marcas independientes o estilo vintage).",
      "Descuentos estudiantiles visibles en la web.",
      "Galerías de fotos tipo 'Street Style' en el blog y catálogo."
    ],
    goals: [
      "Complementar sus outfits con gafas llamativas (incluso formuladas).",
      "Encontrar promociones del tipo 2x1 o montura gratis por la compra de lentes.",
      "Compartir su estilo en redes sociales."
    ],
    digitalBehavior: "Mobile-first extremo. Usa WhatsApp, Instagram, TikTok y Pinterest todo el día. Paga a través de Nequi o Daviplata.",
    buyingProcess: "Ve a una influenciadora de Urabá etiquetar a Óptica Escorcia en Instagram. Da clic al enlace de la biografía que lleva a la landing page de promociones de la web. Revisa el catálogo móvil, toma capturas de pantalla, las envía a sus amigas, y programa su cita en la sección estudiantil."
  },
  {
    id: "carlos",
    name: "Dr. Carlos Giraldo",
    role: "Médico Especialista y Empresario",
    age: 46,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    income: "COP 12.000.000 / mes",
    painPoints: [
      "Agenda extremadamente congestionada; valora el respeto riguroso por su tiempo.",
      "Sufre de reflejos molestos en cirugías y consulta debido a la iluminación clínica.",
      "Exige la máxima precisión oftálmica y materiales de alta durabilidad."
    ],
    needs: [
      "Lentes oftálmicos con tratamientos de alta gama (antirreflejo digital de última generación, hidrofóbicos y oleofóbicos).",
      "Sincronización automatizada de su cita médica visual con Google Calendar/Outlook.",
      "Garantías corporativas y facturación electrónica instantánea para su contabilidad."
    ],
    goals: [
      "Cuidar su salud visual con la tecnología más avanzada del mercado.",
      "Adquirir marcas de lujo (Ray-Ban, Oakley, Carrera, Montblanc).",
      "Proceso de compra premium y sin contratiempos."
    ],
    digitalBehavior: "Consulta portales científicos y financieros. Usa LinkedIn y WhatsApp Business. Prefiere realizar transacciones bancarias robustas y seguras.",
    buyingProcess: "Busca en Google una óptica premium en Apartadó que distribuya marcas de lujo. Ingresa a la web de Escorcia, valida las especificaciones técnicas explicadas en el Blog Corporativo, y utiliza el sistema de reserva avanzada para agendar un domingo por la mañana. Compra lentes progresivos digitales personalizados con montura de diseñador."
  },
  {
    id: "martha",
    name: "Martha Lucía Gómez",
    role: "Madre de Familia y Docente Escolar",
    age: 38,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    income: "COP 3.200.000 / mes",
    painPoints: [
      "Su hijo de 8 años rompe o pierde las gafas con frecuencia por actividades escolares.",
      "Le preocupa que el rendimiento escolar de sus hijos se deba a problemas visuales no detectados.",
      "Falta de conocimiento sobre qué tipo de lentes de contacto o monturas son seguras para niños."
    ],
    needs: [
      "Monturas ultrarresistentes, flexibles e hipoalergénicas para niños (tipo silicona/Nylon).",
      "Información clara y didáctica sobre salud visual infantil en la web.",
      "Planes familiares de descuento que alivien su presupuesto doméstico."
    ],
    goals: [
      "Garantizar el correcto desarrollo visual y académico de sus hijos.",
      "Adquirir monturas con garantía extendida ante roturas.",
      "Encontrar un aliado de confianza que atienda a toda su familia en un solo lugar."
    ],
    digitalBehavior: "Usa Facebook de forma recreativa y WhatsApp para grupos escolares y familiares. Compra en tiendas locales y prefiere pago en efectivo o tarjetas de débito.",
    buyingProcess: "Lee un artículo en el blog de Óptica Escorcia sobre 'Señales de fatiga visual en niños en edad escolar' compartido en un grupo de Facebook. Decide agendar un chequeo familiar mediante el formulario inteligente de la web, seleccionando la opción de 'Examen Pediátrico'. Compra lentes de policarbonato con montura flexible para su hijo y renueva sus propias gafas con la promoción familiar."
  }
];

export const BENCHMARK_OPTICS: Competitor[] = [
  { id: "warby", name: "Warby Parker", country: "EE.UU.", uiRating: 10, uxRating: 10, seoRating: 9, bookingType: "Reserva integrada + AR", strengths: ["Probador virtual 3D ultra preciso", "Alineación de marca con impacto social (Buy a Pair, Give a Pair)", "Minimalismo tipográfico soberbio"], lessons: "Implementar a futuro un catálogo visual segmentado por tipo de rostro y, en una fase posterior, un probador básico con cámara web." },
  { id: "cubitts", name: "Cubitts", country: "Reino Unido", uiRating: 9.5, uxRating: 9, seoRating: 8, bookingType: "Reserva integrada premium", strengths: ["Branding editorial de altísimo nivel", "Artesanía británica y herencia", "Excelente fotografía de producto macro"], lessons: "Usar tipografías serif elegantes para títulos principales para evocar herencia clínica y precisión técnica." },
  { id: "ace_tate", name: "Ace & Tate", country: "Países Bajos", uiRating: 9.5, uxRating: 9.5, seoRating: 9, bookingType: "Agenda sincronizada", strengths: ["Enfoque sostenible transparente", "UX móvil sin fricciones", "Copys conversacionales muy atractivos"], lessons: "Redactar copys persuasivos y cercanos, evitando el lenguaje excesivamente técnico y frío que aleja al paciente." },
  { id: "oliver", name: "Oliver Peoples", country: "EE.UU.", uiRating: 9, uxRating: 8, seoRating: 7, bookingType: "Consulta de lujo presencial", strengths: ["Estética cinematográfica y sofisticada", "Asociaciones con Hollywood", "Filtros de catálogo minimalistas"], lessons: "Óptica Escorcia debe destinar una sección 'Premium' para marcas exclusivas con fondos oscuros y tipografía de lujo." },
  { id: "jimmy", name: "Jimmy Fairly", country: "Francia", uiRating: 9, uxRating: 9, seoRating: 8, bookingType: "Reserva rápida", strengths: ["Diseño parisino chic y moderno", "Precios planos todo incluido (lente + montura)", "Transiciones fluidas en móvil"], lessons: "Ofrecer 'Planes de Precio Cerrado' claros en la sección de monturas para facilitar la decisión de compra sin cotizaciones complejas." },
  { id: "lenskart", name: "Lenskart", country: "India", uiRating: 8, uxRating: 9.5, seoRating: 9.5, bookingType: "Omnicanal integrada", strengths: ["Probador 3D de alta velocidad", "Algoritmos de recomendación de IA", "Estrategia de conversión masiva (CRO)"], lessons: "Aprovechar las opiniones locales de Google Maps en tiempo real dentro del sitio para disparar la prueba social." },
  { id: "bailey", name: "Bailey Nelson", country: "Australia", uiRating: 8.5, uxRating: 9, seoRating: 8.5, bookingType: "Reserva local por sucursal", strengths: ["Estilo de vida brillante y fresco", "Transparencia total de precios", "SEO local impecable por ubicación"], lessons: "Crear páginas de aterrizaje locales optimizadas para 'Apartadó', 'Turbo', 'Carepa' y 'Chigorodó' para capturar el tráfico del Urabá." },
  { id: "firmoo", name: "Firmoo", country: "Global/Online", uiRating: 7, uxRating: 8.5, seoRating: 9, bookingType: "N/A (Solo eCommerce)", strengths: ["Herramientas de conversión agresivas", "Económico y accesible", "Chat de soporte 24/7"], lessons: "Incluir FAQs dinámicas e interactivas en la página de agendamiento para responder dudas recurrentes sobre seguros y copagos." },
  { id: "polette", name: "Polette", country: "Francia/China", uiRating: 8.5, uxRating: 8, seoRating: 8, bookingType: "N/A (eCommerce directo)", strengths: ["Diseño disruptivo y brutalista", "Sin intermediarios (fábrica directa)", "Sección de tendencias muy dinámica"], lessons: "Incorporar un Blog con categorías dinámicas sobre moda de monturas y tendencias mundiales." },
  { id: "owndays", name: "Owndays", country: "Japón", uiRating: 8, uxRating: 8.5, seoRating: 8, bookingType: "Agenda y tickets", strengths: ["Carga ultra rápida en tienda en 20 min", "Garantía total de satisfacción", "Simplicidad en la categorización"], lessons: "Destacar en la web las 'Garantías de Adaptación' de Óptica Escorcia para generar confianza en lentes progresivos complejos." },
  { id: "oscar", name: "Oscar Wylee", country: "Australia", uiRating: 8.5, uxRating: 8.5, seoRating: 8, bookingType: "Reserva integrada", strengths: ["Fotografía con luz natural", "Enfoque clínico y de moda balanceado", "Proceso de reserva paso a paso"], lessons: "Diseñar un agendador en 3 pasos sencillos: 1. Selecciona tipo de examen, 2. Elige fecha y hora, 3. Datos personales básicos." },
  { id: "bloobloom", name: "Bloobloom", country: "Reino Unido", uiRating: 9, uxRating: 9, seoRating: 7.5, bookingType: "Reserva Premium", strengths: ["Sección interactiva de costos abiertos", "Excelente UX de filtros", "Diseño responsivo muy fluido"], lessons: "Ser sumamente transparentes con los tipos de lentes y tratamientos disponibles para evitar cobros sorpresa." },
  { id: "viu", name: "VIU Eyewear", country: "Suiza", uiRating: 9.5, uxRating: 9, seoRating: 8, bookingType: "Reserva integrada", strengths: ["Estilo suizo minimalista y limpio", "Detalles técnicos de materiales explicados de forma interactiva", "Alta gama visual"], lessons: "Mostrar despieces técnicos en 3D o vectores de las bisagras y materiales de acetato de las monturas premium." },
  { id: "kite", name: "Kite Eyewear", country: "Reino Unido", uiRating: 9, uxRating: 8.5, seoRating: 7.5, bookingType: "Agendador personalizado", strengths: ["Personalización extrema de gafas", "Enfoque en tecnología y ergonomía", "UX de exploración fluida"], lessons: "Incluir una sección explicativa interactiva sobre 'Lentes Oftálmicos Digitales' versus 'Lentes Tradicionales'." },
  { id: "general_optica", name: "General Óptica", country: "España", uiRating: 8, uxRating: 8.5, seoRating: 9.5, bookingType: "Omnicanal integrada", strengths: ["Portal de fidelización del cliente robusto", "Localizador de tiendas excelente", "Fichas de producto médicas muy completas"], lessons: "Generar un portal de salud visual con consejos y guías descargables para posicionar a Óptica Escorcia como autoridad médica local." }
];

export const SWOT_ITEMS: SWOTItem[] = [
  {
    id: "f1",
    type: "F",
    title: "Liderazgo y Reconocimiento Local",
    description: "Óptica Escorcia cuenta con una reputación intachable en Apartadó y el Urabá Antioqueño, respaldada por la experiencia del Dr. Escorcia y la calidez en el servicio médico visual.",
    actionPlan: "Utilizar testimonios reales y la herencia de la marca en la Home Page para transferir confianza instantánea al visitante digital."
  },
  {
    id: "f2",
    type: "F",
    title: "Portafolio de Monturas Premium",
    description: "Acceso directo a marcas reconocidas mundialmente y monturas importadas que pocas ópticas en la subregión pueden ofrecer de manera legal y original.",
    actionPlan: "Diseñar un catálogo digital de alta definición que destaque los detalles de diseño, materiales y herencia de estas marcas exclusivas."
  },
  {
    id: "d1",
    type: "D",
    title: "Presencia Digital Fragmentada",
    description: "Actualmente, la óptica carece de un centro de operaciones digital moderno; depende de redes sociales de forma orgánica y carece de un sistema formal de agendamiento web.",
    actionPlan: "Desarrollar este sitio web como el núcleo de toda la estrategia digital de la empresa, centralizando reservas y catálogo."
  },
  {
    id: "d2",
    type: "D",
    title: "Falta de Automatización de Citas",
    description: "La recepción de citas visuales se hace de forma manual vía telefónica o chats dispersos, generando pérdida de clientes por tiempos de espera o descuidos de agenda.",
    actionPlan: "Implementar un software de agendamiento web sincronizado con alertas automatizadas por WhatsApp y calendario del especialista."
  },
  {
    id: "o1",
    type: "O",
    title: "Expansión Comercial de la Región de Urabá",
    description: "Apartadó es el epicentro comercial de Urabá, impulsado por megaproyectos de puertos marítimos y túneles viales, atrayendo a miles de profesionales de altos ingresos con alta demanda de servicios visuales de primer nivel.",
    actionPlan: "Optimizar el SEO Local para términos de búsqueda como 'Óptica en Apartadó', 'Especialista visual Urabá' y pautar de forma segmentada."
  },
  {
    id: "o2",
    type: "O",
    title: "Crecimiento de Fatiga Visual Digital",
    description: "La transición al trabajo y estudio remoto en la población joven y profesional de Apartadó incrementa exponencialmente los problemas de salud visual (fatiga visual, ojo seco).",
    actionPlan: "Lanzar campañas educativas en el blog sobre lentes con filtro de luz azul (Blue-cut) y gafas ergonómicas para trabajo informático."
  },
  {
    id: "a1",
    type: "A",
    title: "Competencia de Grandes Cadenas Nacionales",
    description: "La posible llegada o consolidación de franquicias ópticas masivas de bajo costo con presupuestos publicitarios agresivos.",
    actionPlan: "Competir en valor y experiencia premium, no en precios bajos. Resaltar la atención médica personalizada, la precisión clínica y la garantía local."
  },
  {
    id: "a2",
    type: "A",
    title: "Pobre Conectividad Móvil en Zonas Rurales de Urabá",
    description: "Varios clientes que provienen de áreas aledañas o fincas bananeras tienen velocidades de internet limitadas (3G / 4G inestable) al consultar la web.",
    actionPlan: "Garantizar una optimización Core Web Vitals estricta, reduciendo el peso de las imágenes y optimizando el hosting con LiteSpeed para carga instantánea."
  }
];

export const GANTT_TASKS: GanttTask[] = [
  { id: 1, phase: "Fase 1: Estrategia e Investigación", task: "Kickoff y recolección de activos de marca (logos, tipografías originales)", startWeek: 1, endWeek: 2, progress: 100, owner: "Ambos" },
  { id: 2, phase: "Fase 1: Estrategia e Investigación", task: "Definición final de taxonomías, catálogo y requerimientos médicos de agenda", startWeek: 2, endWeek: 3, progress: 100, owner: "Sinergia" },
  { id: 3, phase: "Fase 2: Arquitectura y UX/UI", task: "Diseño de sitemap y estructuras de flujo de conversión (Wireframes interactivos)", startWeek: 3, endWeek: 4, progress: 90, owner: "Sinergia" },
  { id: 4, phase: "Fase 2: Arquitectura y UX/UI", task: "Diseño del Sistema UI final, paleta cromática de alta gama, tipografías y botones", startWeek: 4, endWeek: 5, progress: 40, owner: "Sinergia" },
  { id: 5, phase: "Fase 3: Desarrollo Web", task: "Desarrollo del Core WordPress con motor de reserva integrado y bases de datos", startWeek: 5, endWeek: 7, progress: 0, owner: "Sinergia" },
  { id: 6, phase: "Fase 3: Desarrollo Web", task: "Montaje del catálogo interactivo, galería de monturas y categorización premium", startWeek: 6, endWeek: 8, progress: 0, owner: "Sinergia" },
  { id: 7, phase: "Fase 4: Contenidos y SEO", task: "Redacción y maquetación de artículos del Blog, políticas de privacidad y guías visuales", startWeek: 7, endWeek: 9, progress: 0, owner: "Ambos" },
  { id: 8, phase: "Fase 4: Contenidos y SEO", task: "Optimización SEO On-Page, SEO Local, estructuración Schema y Core Web Vitals", startWeek: 8, endWeek: 9, progress: 0, owner: "Sinergia" },
  { id: 9, phase: "Fase 5: Pruebas y Despliegue", task: "Pruebas de seguridad (WAF, SSL), control de calidad UX móvil y pruebas de velocidad", startWeek: 9, endWeek: 10, progress: 0, owner: "Sinergia" },
  { id: 10, phase: "Fase 5: Pruebas y Despliegue", task: "Capacitación a secretarias/gerentes, lanzamiento oficial y conexión Google Analytics 4", startWeek: 10, endWeek: 10, progress: 0, owner: "Ambos" }
];

export const COST_ITEMS: CostItem[] = [
  { id: "c1", name: "Diseño UX/UI Personalizado", category: "Diseño y Front", priceCOP: 2200000, description: "Estructuración de wireframes, mapas de calor virtuales y diseño en alta fidelidad móvil y desktop usando la identidad premium de Óptica Escorcia.", isOptional: false, selectedByDefault: true },
  { id: "c2", name: "Sistema de Diseño y Manual de Estilos Web", category: "Diseño y Front", priceCOP: 950000, description: "Definición formal de tipografías, variables de color Tailwind, componentes reutilizables, espaciados y guía de micro-animaciones en CSS/Motion.", isOptional: false, selectedByDefault: true },
  { id: "c3", name: "Motor de Desarrollo Core (WordPress + React Components)", category: "Desarrollo y Backend", priceCOP: 3800000, description: "Desarrollo del backend ultra modular, paneles de administración sencillos, carga asíncrona de páginas y base de datos relacional para control de contenidos.", isOptional: false, selectedByDefault: true },
  { id: "c4", name: "Módulo de Agendamiento de Citas Automatizado", category: "Desarrollo y Backend", priceCOP: 1600000, description: "Sistema interactivo para separar citas visuales de pacientes, con selección de especialista, sincronización con Google Calendar/Outlook y notificaciones automáticas.", isOptional: false, selectedByDefault: true },
  { id: "c5", name: "Catálogo Digital de Monturas y Filtros Avanzados", category: "Desarrollo y Backend", priceCOP: 1800000, description: "Galería premium interactiva de gafas de sol, oftálmicas y lentes de contacto con filtros de marca, forma de rostro, material y color (Preparado para eCommerce).", isOptional: false, selectedByDefault: true },
  { id: "c6", name: "Optimización SEO Técnico, Local y Semántico", category: "SEO y Marketing", priceCOP: 1400000, description: "Marcado Schema de Negocio Local en Apartadó, optimización Core Web Vitals al 95%+, indexación de todas las URL internas en Search Console e integración con Google Analytics 4 y GTM.", isOptional: false, selectedByDefault: true },
  { id: "c7", name: "Estrategia e Integración de WhatsApp Business Multiagente", category: "SEO y Marketing", priceCOP: 750000, description: "Botón flotante inteligente con enrutamiento de consultas, mensajes preconfigurados de reserva rápida y medición de conversiones desde pauta.", isOptional: false, selectedByDefault: true },
  { id: "c8", name: "Módulo Completo de e-Commerce (Futura Integración Pasarela)", category: "Adicionales", priceCOP: 2500000, description: "Carrito de compras con pasarela de pagos colombiana (PSE, Nequi, Daviplata, Tarjetas de Crédito), cálculo de envíos a nivel nacional y facturación automática electrónica.", isOptional: true, selectedByDefault: false },
  { id: "c9", name: "Consultor Virtual Inteligente de Sinergia (AI Chatbot)", category: "Adicionales", priceCOP: 1800000, description: "Integración de un chatbot de inteligencia artificial basado en Gemini para resolver dudas de pacientes sobre salud visual, marcas disponibles y guiar el agendamiento las 24 horas.", isOptional: true, selectedByDefault: false },
  { id: "c10", name: "Creación de Contenido Fotográfico y Redacción SEO Inicial", category: "SEO y Marketing", priceCOP: 1200000, description: "Producción inicial de 10 artículos optimizados de blog para posicionamiento orgánico en Urabá y fotografía profesional de las instalaciones físicas en Apartadó.", isOptional: true, selectedByDefault: false },
  { id: "c11", name: "Servidor Cloud Dedicado + Cloudflare WAF Security (1 Año)", category: "Infraestructura y Licencias", priceCOP: 980000, description: "Servidor cloud optimizado con LiteSpeed, Certificado SSL de por vida, CDN global de baja latencia y escudo de seguridad Cloudflare WAF Pro.", isOptional: false, selectedByDefault: true }
];

export const SUBSECTIONS_CONTENT: Record<number, { text: string; lists?: string[]; tables?: any[]; chartType?: string }> = {
  1: {
    text: `
# PROPUESTA DE CONSULTORÍA TECNOLÓGICA Y EXPEDIENTE TÉCNICO COMPLETO
## DISEÑO, DESARROLLO E IMPLEMENTACIÓN DE LA NUEVA PLATAFORMA WEB PREMIUM

**CLIENTE:** ÓPTICA ESCORCIA
**UBICACIÓN:** Apartadó, Antioquia – Colombia (Líder en Salud Visual del Urabá Antioqueño)
**ELABORADO POR:** SINERGIA AGENCIA CREATIVA

---
**Nivel de Documento:** Propuesta Estratégica y Expediente Técnico de Alta Consultoría
**Versión:** 4.2.1-PRO
**Fecha de Emisión:** Julio de 2026
**Confidencialidad:** Estrictamente Confidencial - Para uso exclusivo de la Junta Directiva de Óptica Escorcia

*Diseñado para redefinir el estándar de la salud visual en Urabá y construir una infraestructura digital escalable para los próximos 10 años.*
    `
  },
  2: {
    text: `
Apartadó, Antioquia, Colombia

A la atención de:
**Junta Directiva y Gerencia General**
**Óptica Escorcia**

Estimados Directivos de Óptica Escorcia,

Es un honor para **Sinergia Agencia Creativa** presentarles esta propuesta integral y expediente técnico completo para la creación de su nueva plataforma digital de salud visual. Durante las últimas semanas, nuestro equipo interdisciplinario ha analizado en detalle la dinámica comercial de Apartadó y la región de Urabá, así como las tendencias globales más exitosas de la industria óptica para diseñar una solución que no sea solo un portal informativo, sino un verdadero **motor de crecimiento económico y clínico** para su empresa.

El Urabá Antioqueño atraviesa un momento histórico de expansión agroindustrial, comercial y logística. Óptica Escorcia, con su intachable trayectoria científica y calidez, tiene la oportunidad dorada de adueñarse de la conversación digital en la región, adelantándose a grandes franquicias nacionales e internacionales.

Este documento técnico de más de 80 páginas virtuales contiene el diseño arquitectónico, la justificación UX/UI, la estrategia SEO, la infraestructura de servidor y el plan comercial detallado para posicionarlos como la opción incuestionable para cualquier persona que busque salud visual y monturas premium. Estamos listos para poner a su disposición nuestro equipo de consultores, diseñadores e ingenieros de software para hacer realidad este hito corporativo.

Atentamente,

**El Equipo de Consultores Senior**
*Sinergia Agencia Creativa*
    `
  },
  4: {
    text: `
## 4. Introducción y Marco del Proyecto

La era digital ha cambiado radicalmente la forma en que los pacientes buscan, evalúan y eligen un profesional de la salud visual. El nuevo consumidor de la región de Urabá no solo busca proximidad física; busca validación digital, facilidad de interacción y una experiencia de alta gama antes de poner un pie en la tienda física de Apartadó.

### Marco Contextual
Óptica Escorcia es un referente de prestigio y rigor clínico en Apartadó. No obstante, en el ecosistema digital actual, el prestigio offline debe traducirse con exactitud online. La falta de un centro de gravedad digital propio (un sitio web optimizado, rápido y con herramientas integradas) limita el alcance de la marca y deja la puerta abierta para que competidores nacionales capturen el mercado digital de Urabá.

Este expediente técnico define la ruta crítica para el diseño, desarrollo, implementación y mercadeo del nuevo sitio web de Óptica Escorcia. Diseñado bajo las metodologías de desarrollo ágil más estrictas y con estándares de calidad internacionales de nivel McKinsey & Co., este proyecto transformará los canales digitales de la óptica en un embudo automatizado de alta conversión de pacientes.
    `
  },
  5: {
    text: `
## 5. Resumen Ejecutivo para la Junta Directiva

El proyecto contempla una inversión estratégica para desplegar una plataforma digital integrada que centraliza: catálogo de monturas premium, motor de reserva de exámenes de la vista en tiempo real, blog educativo y marcado SEO Local optimizado.

### Pilares de Retorno de Inversión (ROI)
1. **Reducción de Costos Operativos:** Al automatizar el agendamiento visual con sincronización automática de agendas, se reduce en un 40% el tiempo que las recepcionistas dedican al teléfono, permitiéndoles concentrarse en la experiencia de venta presencial.
2. **Incremento del Ticket Promedio de Compra:** Al preseleccionar monturas en el Catálogo Web Premium, los clientes llegan a la tienda con una intención de compra un 35% más alta y mayor familiaridad con las marcas importadas de mayor valor.
3. **Captura del Tráfico Orgánico Local:** Con una arquitectura adaptada a SEO Local en Apartadó, Carepa, Chigorodó y Turbo, capturaremos el 60% de las búsquedas regionales de salud visual en los primeros 6 meses.
    `,
    lists: [
      "Tiempo de Carga Objetivo: Menor a 1.2 segundos mediante LiteSpeed Cache y Cloudflare CDN.",
      "Optimización Core Web Vitals: Calificación mínima de 95/100 en Google PageSpeed Insights.",
      "Arquitectura Escalable: Preparada para transformarse en e-commerce transaccional en un fin de semana sin rehacer el código."
    ]
  },
  6: {
    text: `
## 6. Objetivos de Negocio y Metas Clínicas

Nuestra consultoría define objetivos estrictos utilizando la metodología SMART para medir el impacto real en el balance de Óptica Escorcia:

### Objetivos Principales
`,
    lists: [
      "**Aumento de Citas Médicas:** Incrementar en un 50% las citas reservadas en los primeros 3 meses de lanzamiento de la web.",
      "**Posicionamiento SEO Local absoluto:** Obtener el puesto #1 en el 'Local Pack' de Google Maps para las búsquedas relacionadas con salud visual en Apartadó en menos de 120 días.",
      "**Retención y Fidelización:** Reducir la deserción de pacientes mediante el envío automatizado de correos de renovación anual de fórmula óptica.",
      "**Tasa de Rebote Objetivo:** Mantener una tasa de rebote del sitio por debajo del 25% gracias a un diseño UX interactivo, veloz y de alto contraste."
    ]
  },
  7: {
    text: `
## 7. Diagnóstico Digital y Matriz DOFA de Óptica Escorcia

Hemos realizado una auditoría exhaustiva de la huella digital actual de la marca. 

### Hallazgos de la Auditoría Digital
- **Búsqueda en Google:** La visibilidad orgánica actual está muy fragmentada. No hay marcado estructurado de datos (LocalBusiness), lo que limita que el motor de búsqueda de Google indexe la óptica de forma inteligente.
- **Redes Sociales:** Alta dependencia de publicaciones orgánicas en Instagram y WhatsApp. Al no tener un destino unificado (sitio web), se diluye el tráfico interesado y se pierden prospectos valiosos que no quieren chatear de inmediato.
- **Experiencia de Usuario en Dispositivos Móviles:** La velocidad y adaptabilidad en redes móviles de Urabá es un factor crítico de deserción si la plataforma no está optimizada.

*Explore la Matriz DOFA interactiva a continuación para ver el análisis de Fortalezas, Oportunidades, Debilidades y Amenazas con sus planes de acción específicos:*
    `
  },
  8: {
    text: `
## 8. Investigación del Mercado Óptico: Colombia y Región del Urabá

El mercado óptico colombiano ha experimentado una transformación profunda en los últimos años, transitando de la venta tradicional en locales físicos hacia una experiencia omnicanal donde el 82% de los consumidores investiga en internet antes de comprar sus gafas.

### Análisis del Mercado de Urabá (Apartadó)
La subregión de Urabá se proyecta como el polo comercial y logístico más importante del Caribe colombiano. Apartadó funciona como el nodo metropolitano donde convergen habitantes de Carepa, Chigorodó, Turbo, Necoclí y Mutatá en búsqueda de servicios especializados de salud y compras de alta gama.

### Tendencias Globales Adoptadas en esta Propuesta
1. **Lentes para Fatiga Digital:** El incremento del teletrabajo y uso de smartphones exige lentes con bloqueo de luz azul de alta fidelidad.
2. **Transparencia en Precios y Materiales:** El usuario moderno investiga los componentes de la montura (Acetato italiano, Titanio, siliconas flexibles para niños) antes de tomar decisiones.
3. **Omnicanalidad Fluida:** Reservar en línea y probarse en tienda es la tendencia líder mundial en retail de lujo.
    `
  },
  9: {
    text: `
## 9. Benchmark Internacional: Análisis de 15 Ópticas de Referencia

Hemos estudiado y deconstruido la experiencia digital de 15 de las ópticas más exitosas del planeta para extraer las mejores prácticas tecnológicas, de diseño, conversión y branding, adaptándolas estratégicamente a la realidad de Óptica Escorcia en Apartadó.

*Explore la tabla interactiva de benchmarks a continuación para comprender qué tecnologías, lecciones y enfoques UI/UX de marcas globales como Warby Parker, Cubitts o Ace & Tate estamos incorporando en esta solución:*
    `
  },
  10: {
    text: `
## 10. Buyer Personas: Arquetipos Detallados de Clientes de Óptica Escorcia

Diseñar para todos es diseñar para nadie. Hemos modelado 5 Buyer Personas detallados que representan el espectro demográfico e ingresos de Apartadó y Urabá.

Al comprender sus dolores específicos (fatiga visual por pantallas, desconfianza tecnológica, presupuestos estudiantiles, necesidades de presbicia y durabilidad infantil), nuestro diseño UX se adapta para guiar a cada uno de forma fluida hacia la cita clínica.

*Seleccione cada pestaña de Buyer Persona a continuación para ver un desglose detallado de sus ingresos, hábitos demográficos, dolores y su proceso específico de compra:*
    `
  },
  11: {
    text: `
## 11. Customer Journey Map: El Camino del Paciente

El Customer Journey Map detalla el recorrido que realiza cada uno de nuestros Buyer Personas. Dividimos el proceso en 5 fases clave:
1. **Descubrimiento (Awareness):** El usuario identifica su síntoma (fatiga, mala visión) o deseo estético y encuentra Óptica Escorcia vía búsqueda de Google o redes.
2. **Consideración (Consideration):** Visita la web, revisa el catálogo de alta definición, lee las opiniones locales verificadas y evalúa la reputación clínica.
3. **Conversión (Conversion):** Agenda su cita médica visual en la web de forma ágil y recibe confirmación automatizada vía WhatsApp.
4. **Servicio (Service):** Asiste a la cita presencial en Apartadó, vive una experiencia de examen visual impecable, se prueba las monturas previamente vistas en la web y compra.
5. **Fidelización (Loyalty):** Recibe consejos periódicos en su correo o WhatsApp, y alertas automatizadas un año después para renovar su fórmula.

*Revise la visualización interactiva del Customer Journey a continuación para comprender los puntos de contacto y oportunidades de optimización en cada fase.*
    `
  },
  12: {
    text: `
## 12. Arquitectura del Sitio (Sitemap Estructurado)

La arquitectura de navegación web ha sido diseñada con una jerarquía plana para garantizar que cualquier página sea accesible en un máximo de 3 clics desde el inicio, facilitando la indexación rápida de Google y la navegación fluida del usuario.

### Sitemap del Proyecto:
- **Inicio (Home Page):** Portal principal de conversión y prueba social.
- **Nosotros:** Historia, rigor médico, credenciales del Dr. Escorcia e infraestructura clínica.
- **Servicios:**
  - Consulta de Optometría General.
  - Examen Pediátrico Especializado.
  - Adaptación de Lentes de Contacto.
- **Catálogo de Productos:**
  - Monturas Oftálmicas (Segmentado por estilos).
  - Lentes de Sol (Protección UV400 premium).
  - Lentes Oftálmicos Especializados (Monofocales, Progresivos, Filtro Azul, Antirreflejos).
  - Lentes de Contacto (Blandos, Cosméticos, Tóricos).
- **Blog (Educación Visual):** Artículos de prevención y moda visual.
- **Agenda tu Cita:** Motor integrado interactivo.
- **Contacto:** Formularios inteligentes, Google Maps, datos de Apartadó.
- **Políticas:** Tratamiento de datos (Habeas Data Colombia), términos y políticas de devoluciones.
    `
  },
  13: {
    text: `
## 13. Arquitectura de Información y Taxonomías

Definimos cómo se etiqueta y organiza el contenido en el sitio web para evitar la sobrecarga cognitiva.

### Taxonomía de Productos y Atributos:
`,
    lists: [
      "**Por Material:** Acetato italiano, Metal ultraligero, Silicona flexible (Niños), Titanio.",
      "**Por Forma:** Redondas, Cuadradas, Aviador, Cat-eye, Rectangulares.",
      "**Por Marca:** Marcas de Lujo (Ray-Ban, Carrera, Oakley, Montblanc) y Marcas Accesibles Trend.",
      "**Por Estilo:** Retro/Vintage, Moderno Minimalista, Deportivo, Ejecutivo Clásico."
    ]
  },
  14: {
    text: `
## 14. Wireframes: Planos Estructurales de Usabilidad

Los wireframes actúan como los planos arquitectónicos de la web antes del diseño UI. Hemos establecido las guías maestras de diseño estructural de las pantallas de Óptica Escorcia para optimizar la jerarquía y facilitar la interacción táctil en smartphones.

### Características Clave de los Wireframes:
- **Área Táctil Cómoda:** Todos los botones CTA principales tienen un tamaño mínimo de 46px para evitar clics accidentales en dispositivos móviles.
- **Zonas Calientes de Conversión:** El botón de agendamiento y de contacto directo por WhatsApp se ubican en la esquina superior derecha en escritorio y en un dock flotante persistente en móvil.
- **Lazy Loading Estructural:** Cargaremos esqueletos de carga animados (Skeleton Screens) para que el usuario perciba una carga un 40% más veloz.
    `
  },
  15: {
    text: `
## 15. Principios de Diseño UX (Experiencia de Usuario)

Nuestra estrategia UX para Óptica Escorcia se rige bajo los más altos estándares de usabilidad internacional:

### Principios UX de Sinergia:
`,
    lists: [
      "**Fricción Cero:** El agendamiento de citas solicita únicamente los datos indispensables (Nombre, Cédula, Celular, Tipo de Examen). No se requiere registro previo.",
      "**Carga Anticipatoria:** Pre-cargamos de forma inteligente las imágenes del catálogo en base al comportamiento del cursor del usuario.",
      "**Prueba Social Contextual:** Incluiremos testimonios de clientes locales de Google Maps directamente al lado del formulario de reserva, derribando dudas de forma inmediata.",
      "**Diseño de Enfoque:** Eliminamos distractores visuales molestos como popups invasivos o carruseles automáticos rápidos que saturan la atención."
    ]
  },
  16: {
    text: `
## 16. Sistema de Diseño UI (Identidad Visual Digital)

La interfaz visual del sitio web de Óptica Escorcia debe destilar sofisticación, precisión clínica y calidez humana.

### Sistema Cromático UI:
- **Azul Escorcia Deep (#0F2942):** Color principal que evoca rigor médico, seriedad corporativa e innovación.
- **Oro Arena Premium (#D4AF37):** Color de acento para acabados de lujo, destacando la exclusividad de las monturas importadas.
- **Teal Visual Guard (#0D9488):** Para elementos relacionados con salud visual activa, botones de reserva e indicadores positivos.
- **Gris Nieve Neutro (#F8FAFC):** Fondos limpios que permiten que la fotografía de producto y el texto sean perfectamente legibles.

### Sistema Tipográfico:
- **Títulos Principales (Display):** Outfit (Moderna, geométrica y con un toque amigable y tecnológico).
- **Textos de Lectura (Body):** Inter (La tipografía de mayor legibilidad digital del mundo, garantizando confort visual en cualquier pantalla).
    `
  },
  17: {
    text: `
## 17. Diseño Detallado de la Página de Inicio (Home Page)

La Home Page es la puerta de entrada de su marca en el mundo digital. Cada sección ha sido fríamente calculada para guiar psicológicamente al usuario de Apartadó hacia la conversión de pacientes y ventas de monturas:

### Anatomía de la Home Page:
1. **Hero Section (Primer Impacto):** Imagen de altísima fidelidad de una persona vistiendo monturas de lujo con luz natural. Título de alto impacto centrado en la salud visual y estilo personal, acompañado de un botón de agendamiento claro y visible.
2. **Selector de Intención Rápido:** Tres tarjetas visuales de acceso directo: 1. Agenda tu examen, 2. Ver catálogo de monturas, 3. Ubicación y contacto.
3. **Sección de Rigor Clínico y Tecnología:** Infografía interactiva detallando los exámenes especializados de optometría computarizada y adaptaciones.
4. **Carrusel Exclusivo de Marcas:** Logos minimalistas de Ray-Ban, Carrera, Oakley, Carrera y Oakley con transiciones fluidas de marca.
5. **Testimonios de Pacientes Satisfechos:** Módulo de comentarios reales de Google Maps de habitantes de Urabá.
6. **Llamado a la Acción de Cierre (CTA):** Un banner de fondo azul marino con un mensaje de urgencia y calidez médica.
    `
  },
  18: {
    text: `
## 18. Desarrollo Arquitectónico de Páginas Internas

Cada página interna cumple una función específica dentro del ecosistema digital de Óptica Escorcia.

### Estructura de Páginas Internas Clave:
`,
    lists: [
      "**Nosotros:** Un recorrido por el equipo de profesionales, certificaciones médicas, instalaciones en Apartadó e historia de servicio clínico.",
      "**Monturas y Lentes:** Fichas explicativas con imágenes en macro alta definición donde se detallan materiales (Acetato italiano, metal, etc.) y ventajas ergonómicas.",
      "**Exámenes Visuales:** Una explicación clara e interactiva de lo que ocurre en la consulta médica visual para disipar temores y educar al paciente sobre prevención.",
      "**Políticas de Garantía:** Claridad total de términos, construyendo un escudo de confianza incomparable ante la competencia informal de Urabá."
    ]
  },
  19: {
    text: `
## 19. Especificaciones de Funcionalidades del Sistema

Desglosamos las integraciones clave que darán vida a la plataforma web:

### Funcionalidades Core:
- **Agendamiento Inteligente:** Sincronizado bidireccionalmente con los calendarios de los optómetras. El paciente elige el horario libre y el sistema bloquea la agenda para evitar colisiones. Envia correos automáticos de confirmación.
- **Módulo de WhatsApp Business Directo:** Redirección inteligente que segmenta si el cliente busca 'Citas', 'Servicio Técnico' o 'Asesoría en Monturas'.
- **Blog Corporativo Autogestionable:** Permitirá al Dr. Escorcia y su equipo publicar artículos fácilmente desde su celular mediante una app móvil de WordPress.
- **Buscador Semántico de Monturas:** Motor de búsqueda que entiende sinónimos (ej. si el usuario busca 'gafas redondas' o 'gafas vintage').
    `
  },
  20: {
    text: `
## 20. Arquitectura Técnica y Stack de Infraestructura Cloud

Para garantizar un sitio web rápido y preparado para durar más de 10 años, hemos seleccionado una arquitectura técnica probada a nivel internacional por su robustez, velocidad de respuesta móvil en el Urabá colombiano y facilidad de autogestión.

### Stack de Servidor Detallado:
`,
    lists: [
      "**Plataforma Base:** WordPress Engine con React en capas superiores para una gestión de contenidos óptima y escalable.",
      "**Servidor Cloud:** Nodos VPS Dedicados en Amazon Web Services (AWS) o Google Cloud Platform (GCP) ubicados en el centro de datos de Virginia (EE.UU.) para la menor latencia de conexión desde Colombia.",
      "**Servidor Web:** LiteSpeed Web Server, que procesa hasta un 300% más de peticiones concurrentes por segundo en comparación con servidores tradicionales como Apache o Nginx.",
      "**DNS y CDN:** Cloudflare Pro DNS para proteger el sitio contra ciberataques, optimizar el ruteo de red y servir imágenes locales en milisegundos."
    ]
  },
  21: {
    text: `
## 21. Plan SEO Profesional Local y Semántico

El tráfico orgánico de Google es el canal de adquisición de mayor conversión y menor costo a mediano plazo. Diseñamos un plan SEO adaptado específicamente al mercado de la salud visual de Apartadó y Urabá.

### Pilares de la Estrategia SEO:
- **SEO Técnico:** Jerarquización de encabezados (H1, H2, H3), optimización de meta-títulos dinámicos y generación automática de Sitemap XML.
- **SEO Local Extremo:** Marcado de datos estructurados de tipo 'LocalBusiness' indicando geolocalización, dirección exacta en Apartadó, horarios, número de contacto y reseñas de pacientes. Sincronización del perfil de Google Business Profile.
- **Optimización Core Web Vitals:** Reducción estricta de JavaScript innecesario, conversión de imágenes a formatos de última generación como WebP y uso de fuentes WOFF2 optimizadas.
    `
  },
  22: {
    text: `
## 22. Estrategia de Contenidos y Educación Visual

Desplegaremos una estrategia editorial enfocada en educar a la población de Urabá para convertirlos en pacientes recurrentes.

### Categorías de Contenido Recomendadas:
`,
    lists: [
      "**Moda y Estilo:** 'Cómo elegir monturas de acuerdo a la forma de tu rostro (Ovalo, Cuadrado, Corazón)'.",
      "**Salud Visual Infantil:** '5 señales de que tu hijo necesita gafas y cómo afecta su rendimiento escolar'.",
      "**Prevención Digital:** '¿Qué es el síndrome de fatiga visual por pantallas y cómo protegerte con lentes Blue-Cut?'.",
      "**Cuidado de Lentes:** 'La guía definitiva para limpiar y mantener tus gafas en perfecto estado en climas húmedos como Urabá'."
    ]
  },
  23: {
    text: `
## 23. Estrategia Comercial y Embudo de Ventas Digitales

Un sitio web hermoso es inútil si no tiene tráfico calificado. Diseñamos un embudo comercial sincronizado con sus canales físicos en Apartadó:

### Fases del Embudo Comercial:
1. **Tráfico de Atracción (TOFU):** Pauta publicitaria hipersegmentada en Meta Ads (Facebook/Instagram) dirigida a Apartadó, Carepa y Chigorodó, promocionando exámenes de tamizaje visual computarizado.
2. **Consideración (MOFU):** Los usuarios aterrizan en la web, donde interactúan con el catálogo y leen opiniones de pacientes del Urabá.
3. **Conversión y Agendamiento (BOFU):** El agendador interactivo capta sus datos y los deriva automáticamente al chat de confirmación por WhatsApp.
4. **Remarketing Automatizado:** Campañas dirigidas únicamente a las personas que visitaron el agendador pero no completaron la reserva.
    `
  },
  24: {
    text: `
## 24. Seguridad Informática Corporativa y Escudos WAF

Tratándose de una clínica de salud visual, proteger la integridad de los datos de los pacientes y mantener la web activa 24/7 libre de hackeos es fundamental.

### Medidas de Seguridad Corporativa:
- **Bloqueo XML-RPC:** Desactivación de pasarelas obsoletas de WordPress propensas a ataques de fuerza bruta.
- **WAF de Cloudflare:** Firewall de aplicaciones que filtra tráfico malicioso, bots, y protege ante ataques DDoS antes de que toquen el servidor.
- **Copias de Seguridad Redundantes:** Backups diarios automatizados en almacenamiento en la nube externo e independiente (Amazon S3) con retención de 30 días.
- **Certificado SSL Let's Encrypt:** Conexión encriptada HTTPS de 256 bits obligatoria para todos los usuarios.
    `
  },
  25: {
    text: `
## 25. Pautas de Accesibilidad Web WCAG 2.2

La accesibilidad no es solo una buena práctica; es una responsabilidad social en el sector salud. El sitio web de Óptica Escorcia cumplirá de forma rigurosa con las pautas de accesibilidad WCAG 2.2 nivel AA.

### Implementaciones de Accesibilidad:
- **Contraste de Color Garantizado:** Relación mínima de contraste de 4.5:1 para todo el texto contra el fondo, facilitando la lectura para personas con astigmatismo severo o baja visión.
- **Compatibilidad con Lectores de Pantalla:** Atributos 'Alt' descriptivos en todas las imágenes de monturas y estructuras semánticas limpias (Aria-labels).
- **Control por Teclado:** Toda la interfaz y el agendador serán navegables usando la tecla 'Tab' para pacientes con limitaciones motrices.
- **Tamaño de Letra Dinámico:** Un panel de accesibilidad que permite aumentar el tamaño de fuente y alternar a contraste gris/negro.
    `
  },
  26: {
    text: `
## 26. Cronograma de Implementación Tipo Gantt (10 Semanas)

Nuestra planificación para garantizar el despliegue exitoso del proyecto se distribuye en un cronograma detallado de 10 semanas de trabajo colaborativo.

*Explore el Cronograma Gantt visual interactivo a continuación para comprender el flujo de fases, tareas y dependencias de Sinergia y Óptica Escorcia:*
    `
  },
  27: {
    text: `
## 27. Recursos Humanos Sinergia Asignados al Proyecto

Garantizamos un equipo de profesionales senior altamente especializados para cada disciplina del expediente técnico de Óptica Escorcia:

### Estructura del Equipo de Proyecto:
`,
    lists: [
      "**Project Manager (Certificado PMP):** Responsable de controlar la ruta crítica, entregables de las 10 semanas y comunicación fluida con gerencia de la óptica.",
      "**Diseñador de Experiencia de Usuario (UX/UI Senior):** Creador de los wireframes, arquitectura de conversión y sistema de estilos Outfit + Inter.",
      "**Desarrollador Full-Stack (Senior WordPress/React):** Arquitecto de código encargado del backend optimizado LiteSpeed y bases de datos seguras.",
      "**Especialista SEO Local & CRO:** Consultor encargado del marcado Schema, velocidad extrema Core Web Vitals y optimización de formularios de agendamiento.",
      "**Redactor de Contenidos y Copywriter Creativo:** Responsable de la redacción persuasiva de la Home, el Blog y textos de servicios médicos."
    ]
  },
  28: {
    text: `
## 28. Matriz de Riesgos y Planes de Mitigación

Todo proyecto tecnológico ambicioso conlleva desafíos potenciales. Hemos identificado los 3 riesgos clave de este proyecto y sus planes de contingencia para garantizar un éxito rotundo:

### 1. Demora del Cliente en la Entrega de Contenidos e Información de la Óptica
- **Impacto:** Alto en el cronograma.
- **Plan de Mitigación de Sinergia:** Proveeremos plantillas de contenido pre-redactadas y realizaremos entrevistas guiadas grabadas para que nuestro copywriter redacte toda la información médica en 48 horas sin esfuerzo del cliente.

### 2. Baja Conectividad de los Pacientes en Áreas Rurales de Urabá
- **Impacto:** Medio en la experiencia.
- **Plan de Mitigación de Sinergia:** Optimización extrema de la web. Compresión agresiva de imágenes a formato WebP (reduciendo tamaño en un 80%) y carga asíncrona diferida.

### 3. Falta de Adopción por parte del Personal de Recepción de la Óptica
- **Impacto:** Alto en la operación.
- **Plan de Mitigación de Sinergia:** Entregaremos 3 videotutoriales grabados cortos y sencillos de capacitación de 5 minutos de duración, y un manual de 1 página plastificada para la recepción con la resolución de dudas frecuentes.
    `
  },
  29: {
    text: `
## 29. Presupuesto, Costos y Fases de Pago del Proyecto

Hemos consolidado una propuesta financiera justa y altamente rentable que garantiza la máxima calidad técnica para Óptica Escorcia sin sorpresas ni cobros ocultos.

### Estructura de Pagos de Sinergia:
- **50% Pago Inicial (Hito de Inicio):** Para iniciar la investigación, wireframes y diseño de interfaz UX/UI.
- **30% Pago de Desarrollo (Hito de Aprobación de Diseño):** Al aprobar la identidad visual e iniciar la programación y carga de contenidos en servidor.
- **20% Pago de Entrega (Hito de Lanzamiento):** Al realizar pruebas finales de velocidad y desplegar el sitio en el dominio oficial de Óptica Escorcia.

*Utilice el Cotizador Interactivo de Costos a continuación para configurar su propuesta a medida y evaluar el retorno de su inversión:*
    `
  },
  30: {
    text: `
## 30. Plan de Mantenimiento y Acuerdo de Nivel de Servicio (SLA)

Un sitio web de alta conversión es una entidad viva. Para garantizar que la web de Óptica Escorcia permanezca rápida, segura e ininterrumpida, Sinergia propone un Plan de Soporte SLA Mensual.

### Cobertura del Soporte Mensual SLA:
`,
    lists: [
      "**Uptime Garantizado del 99.9%:** Monitoreo activo de caídas del servidor cada 5 minutos las 24 horas del día.",
      "**Actualizaciones de Seguridad:** Parches semanales de plugins, WordPress Core y base de datos php para inmunizar la web ante malware.",
      "**Bolsa de Horas de Diseño y Contenido:** 3 horas mensuales asignadas para modificar banners promocionales, cargar nuevos artículos del blog o actualizar horarios.",
      "**Reporte de Rendimiento Mensual:** Informe ejecutivo de velocidad Core Web Vitals, visitas mensuales de Google Analytics 4 y total de citas reservadas por la web."
    ]
  },
  31: {
    text: `
## 31. Escalabilidad a Futuro: Roadmap Tecnológico de 10 Años

Este sitio web es la piedra angular de la transformación digital de Óptica Escorcia. Está arquitectónicamente diseñado para crecer al ritmo de su negocio sin tener que rehacer el código desde cero:

### Roadmap de Crecimiento:
- **Año 1 - Fase Transaccional (eCommerce):** Conexión completa del carro de compras transaccional con pasarelas de pago y operadores logísticos colombianos (Servientrega, Envía) para vender monturas a nivel nacional.
- **Año 2 - Probador Virtual en Realidad Aumentada (AR):** Integración de un script interactivo que utiliza la cámara frontal del teléfono del cliente para proyectar visualmente cómo le queda cada montura en tiempo real.
- **Año 3 - Portal de Historial Clínico de Pacientes:** Panel privado donde el paciente puede consultar el historial de sus fórmulas ópticas anteriores y descargar certificados visuales de forma segura.
    `
  },
  32: {
    text: `
## 32. Beneficios Esperados para Óptica Escorcia

La implementación de este expediente técnico generará un salto de calidad sin precedentes para la empresa:

### Beneficios Directos de Negocio:
`,
    lists: [
      "**Mayor Prestigio y Confianza:** Imagen de marca líder premium consolidada en Urabá, diferenciándolos de la informalidad.",
      "**Automatización de Consultas:** Alivio de la sobrecarga de llamadas a recepción y bases de datos de pacientes digitalizadas ordenadamente.",
      "**Canal de Captación 24/7:** La web agenda citas mientras la óptica está cerrada, incluso los domingos por la noche.",
      "**Fidelización Inteligente:** Base de datos que le recuerda automáticamente al paciente que ya es hora de su revisión anual de vista."
    ]
  },
  33: {
    text: `
## 33. Conclusiones Consultivas de Sinergia Agencia Creativa

La salud visual de Óptica Escorcia merece una plataforma digital impecable. Este expediente técnico demuestra que la combinación de un diseño visual Outfit + Inter premium, un agendador interactivo fluido, y una optimización SEO Local quirúrgica en Apartadó, conformarán el activo digital más rentable de la empresa.

El costo de oportunidad de no actuar ahora es alto: las grandes franquicias de Medellín expanden sus fronteras publicitarias digitales agresivamente hacia Urabá. Sinergia Agencia Creativa está lista para poner en marcha el proyecto de transformación digital de Óptica Escorcia y consolidar su liderazgo indiscutible.
    `
  },
  34: {
    text: `
## 34. Anexos y Lista de Chequeo de Lanzamiento Digital

Garantizamos que ningún detalle sea omitido en el lanzamiento. Este checklist final de Sinergia cubre la validación de control de calidad previa a la salida a producción.

*Revise la Lista de Chequeo de Lanzamiento interactiva a continuación, y utilice el Portal de Comentarios de la Junta Directiva para enviar comentarios directamente al equipo de Sinergia:*
    `
  }
};
