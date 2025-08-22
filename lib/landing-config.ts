// Configuración estandarizada para todas las secciones de la landing
export const LANDING_CONFIG = {
  // Estilos de fondo estandarizados - fondo continuo sin separaciones
  background: "bg-black",
  
  // Tamaños de sección estandarizados
  section: {
    padding: "py-20 px-4 md:px-6",
    maxWidth: "max-w-7xl mx-auto",
    fullWidth: "w-full",
  },
  
  // Estilos de texto estandarizados
  typography: {
    title: "text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent leading-relaxed",
    subtitle: "text-xl md:text-2xl vibrancy-secondary-label max-w-3xl mx-auto",
    sectionTitle: "text-3xl md:text-4xl font-bold vibrancy-label golden-text-glow",
    sectionSubtitle: "text-lg md:text-xl vibrancy-secondary-label max-w-3xl mx-auto",
  },
  
  // Estilos de componentes estandarizados
  components: {
    card: "liquid-glass-regular border-yellow-500/20",
    badge: "px-3 py-1 rounded-full liquid-glass-thin vibrancy-tertiary-label border border-yellow-500/20",
    button: "bg-gradient-to-r from-yellow-400/40 via-amber-500/30 to-yellow-600/40 hover:from-yellow-400/60 hover:via-amber-500/50 hover:to-yellow-600/60 border border-yellow-500/30",
  },
  
  // Palabras clave para SEO y contenido
  keywords: [
    "Herramienta para análisis de Metadatos",
    "Fingerprinting Organizations with Collected Archives",
    "Ciberseguridad",
    "Pentesting",
    "Auditoría de Seguridad",
    "Forense digital",
    "Funcionalidades",
    "Análisis de Metadatos",
    "Extracción de información oculta",
    "Google Hacking",
    "Bing Hacking",
    "Descubrimiento de archivos ofimáticos",
    "Descarga masiva de documentos",
    "Descubrimiento de subdominios",
    "Mapeo de red",
    "Transferencia de zonas DNS",
    "Detección automática de DNS Cache",
    "Filtro de criticidad en el log",
    "Vista de Roles",
    "Tipos de archivos analizados",
    "Documentos de Microsoft Office",
    "OpenOffice",
    "Documentos PDF/PS/EPS",
    "Imágenes (metadatos EXIF, ubicación geográfica, cámara utilizada)",
    "Nombres de usuarios del sistema",
    "Rutas de archivos",
    "Versión de software utilizado",
    "Correos electrónicos",
    "Fechas de creación, modificación e impresión",
    "Sistema operativo de creación",
    "Nombre de impresoras utilizadas",
    "Nombres de dominio",
    "IPs descubiertos en metadatos",
    "Recolección de información previa a un PenTest",
    "Seguridad en WordPress",
    "Identificación de vulnerabilidades en sitios web",
    "Protección de datos en archivos públicos (PDFs, imágenes, etc.)",
    "Investigaciones y auditorías de seguridad",
    "Uso junto a Burp y Metasploit",
  ],
  
  // Categorías de funcionalidades
  categories: {
    metadata: [
      "Análisis de Metadatos",
      "Extracción de información oculta",
      "Documentos de Microsoft Office",
      "OpenOffice",
      "Documentos PDF/PS/EPS",
      "Imágenes (metadatos EXIF, ubicación geográfica, cámara utilizada)",
      "Nombres de usuarios del sistema",
      "Rutas de archivos",
      "Versión de software utilizado",
      "Correos electrónicos",
      "Fechas de creación, modificación e impresión",
      "Sistema operativo de creación",
      "Nombre de impresoras utilizadas",
      "Nombres de dominio",
      "IPs descubiertos en metadatos",
    ],
    hacking: [
      "Google Hacking",
      "Bing Hacking",
      "Descubrimiento de archivos ofimáticos",
      "Descarga masiva de documentos",
      "Descubrimiento de subdominios",
      "Mapeo de red",
      "Transferencia de zonas DNS",
      "Detección automática de DNS Cache",
    ],
    security: [
      "Ciberseguridad",
      "Pentesting",
      "Auditoría de Seguridad",
      "Forense digital",
      "Recolección de información previa a un PenTest",
      "Seguridad en WordPress",
      "Identificación de vulnerabilidades en sitios web",
      "Protección de datos en archivos públicos",
      "Investigaciones y auditorías de seguridad",
      "Uso junto a Burp y Metasploit",
    ],
  },
} 