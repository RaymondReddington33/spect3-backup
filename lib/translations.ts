export type Language = 'es' | 'en'

export const translations = {
  es: {
    // Hero Section
    hero: {
      banner: "Technologies: Sigint • Osint • Forensics • Pentesting",
      title: " Advanced Intelligence for Signal Metadata Analysis",
      subtitle: "Herramienta para análisis de Metadatos y Fingerprinting Organizations with Collected Archives",
      uploadText: "Arrastra o clica para subir archivos",
      uploadDescription: "Arrastra archivos aquí para extraer información oculta y realizar análisis forense",
      supportedFormats: "Soporta: PDF, DOCX, XLSX, PPTX, JPG, PNG, MP4, ZIP, EXE, APK, EML, PST y más",
      registerNow: "Registrarse Ahora",
      learnMore: "Saber Más",
      features: {
        advanced: "Análisis Avanzado",
        advancedDesc: "Extracción profunda de metadatos con IA",
        secure: "100% Seguro",
        secureDesc: "Análisis local sin envío de datos",
        fast: "Análisis Rápido",
        fastDesc: "Resultados en segundos"
      },
      categories: {
        cybersecurity: "CIBERSEGURIDAD",
        pentesting: "PENTESTING",
        forensics: "FORENSE DIGITAL",
        audit: "AUDITORÍA DE SEGURIDAD"
      }
    },

    // Upload Area
    upload: {
      title: "Análisis de Metadatos",
      analyzing: "Analizando archivo...",
      analyzingDescription: "Extrayendo metadatos y detectando amenazas",
      completed: "Análisis completado",
      file: "Archivo:",
      size: "Tamaño:",
      risk: "Riesgo:",
      viewAnalysis: "Ver análisis completo",
      analyzeAnother: "Analizar otro archivo"
    },

    // Technical Overview
    technicalOverview: {
      title: "Visión Técnica",
      subtitle: "Capacidades avanzadas para análisis forense y detección de amenazas",
      capabilities: {
        metadata: {
          title: "Análisis de Metadatos Avanzado",
          description: "Extracción profunda de información oculta en archivos digitales con análisis forense automatizado",
          features: [
            "Metadatos EXIF, XMP, IPTC",
            "Información de cámara y GPS",
            "Datos de creación y modificación",
            "Información de software utilizado",
            "Datos de impresora y sistema"
          ]
        },
        threats: {
          title: "Detección de Amenazas en Tiempo Real",
          description: "Identificación automática de patrones maliciosos y vulnerabilidades ocultas",
          features: [
            "Análisis de malware signatures",
            "Detección de código malicioso",
            "Identificación de vulnerabilidades",
            "Análisis de comportamiento sospechoso",
            "Alertas en tiempo real"
          ]
        },
        fingerprinting: {
          title: "Fingerprinting de Organizaciones",
          description: "Mapeo completo de infraestructuras y activos digitales de organizaciones",
          features: [
            "Descubrimiento de subdominios",
            "Mapeo de infraestructura",
            "Identificación de tecnologías",
            "Análisis de huella digital",
            "Mapeo de activos críticos"
          ]
        },
        integration: {
          title: "Integración con Herramientas de Seguridad",
          description: "Compatibilidad total con herramientas profesionales de pentesting y análisis",
          features: [
            "Integración con Burp Suite",
            "Compatibilidad con Metasploit",
            "APIs para herramientas personalizadas",
            "Exportación de datos en múltiples formatos",
            "Integración con SIEM y SOAR"
          ]
        }
      },
      additionalFeatures: {
        title: "Funcionalidades Especializadas",
        subtitle: "Características avanzadas para análisis forense y auditoría de seguridad",
        items: [
          "Google Hacking y Bing Hacking",
          "Descubrimiento de archivos ofimáticos",
          "Análisis de documentos PDF y Office",
          "Extracción de metadatos de imágenes",
          "Detección de información sensible",
          "Análisis de archivos comprimidos",
          "Identificación de malware oculto",
          "Mapeo de redes y subdominios",
          "Análisis de logs y eventos"
        ]
      }
    },

    // Roadmap
    roadmap: {
      title: "Roadmap Tecnológico",
      subtitle: "Evolución continua de capacidades para mantenerse a la vanguardia de las amenazas emergentes",
      phases: {
        current: "En Progreso",
        planned: "Planificado",
        completed: "Completado"
      },
      callToAction: {
        title: "Únete al Futuro de la Inteligencia",
        description: "Spect3 está diseñado para evolucionar con las amenazas emergentes. Nuestro roadmap refleja años de investigación en colaboración con centros de inteligencia líderes mundiales.",
        button: "Solicitar Demo Personalizada"
      }
    },

    // Authentication
    auth: {
      login: {
        title: "Acceso Seguro",
        subtitle: "Plataforma de seguridad y detección de amenazas",
        email: "Email",
        password: "Contraseña",
        passwordPlaceholder: "Ingresa tu contraseña",
        loginButton: "Acceder a Spect3",
        authenticating: "Autenticando...",
        invalidCredentials: "Credenciales inválidas. Por favor, inténtalo de nuevo.",
        errorOccurred: "Ha ocurrido un error. Por favor, inténtalo de nuevo.",
        demoCredentials: "Credenciales demo: agent@spect3.com / demo123"
      },
      register: {
        title: "Registro Spect3",
        corporateEmail: "Email Corporativo",
        emailPlaceholder: "agente@organizacion.com",
        password: "Contraseña",
        passwordPlaceholder: "••••••••",
        organization: "Organización",
        organizationPlaceholder: "Centro de Inteligencia Nacional",
        sector: "Sector",
        selectSector: "Seleccionar sector",
        sectors: {
          intelligence: "Centro de Inteligencia",
          military: "Fuerzas Armadas",
          ngo: "ONG / Organización Civil",
          political: "Partido Político",
          corporate: "Empresa Privada",
          government: "Gobierno / Administración"
        },
        createAccountButton: "Crear Cuenta y Acceder",
        termsText: "Al registrarte, aceptas nuestros términos de servicio y política de privacidad. Spect3 cumple con estándares militares de seguridad."
      },
      navigation: {
        alreadyHaveAccount: "Ya tengo cuenta",
        back: "← Volver"
      }
    },

    // Footer
    footer: {
      copyright: "© 2025 Spect3 Intelligence Platform. Todos los derechos reservados.",
      language: "Idioma:",
      languages: {
        es: "Español",
        en: "English"
      }
    }
  },

  en: {
    // Hero Section
    hero: {
      banner: "Technologies: Sigint • Osint • Forensics • Pentesting",
      title: " Advanced Intelligence for Signal Metadata Analysis",
      subtitle: "Tool for Metadata Analysis and Fingerprinting Organizations with Collected Archives",
      uploadText: "Drag or click to upload files",
      uploadDescription: "Drag files here to extract hidden information and perform forensic analysis",
      supportedFormats: "Supports: PDF, DOCX, XLSX, PPTX, JPG, PNG, MP4, ZIP, EXE, APK, EML, PST and more",
      registerNow: "Register Now",
      learnMore: "Learn More",
      features: {
        advanced: "Advanced Analysis",
        advancedDesc: "Deep metadata extraction with AI",
        secure: "100% Secure",
        secureDesc: "Local analysis without data transmission",
        fast: "Fast Analysis",
        fastDesc: "Results in seconds"
      },
      categories: {
        cybersecurity: "CYBERSECURITY",
        pentesting: "PENTESTING",
        forensics: "DIGITAL FORENSICS",
        audit: "SECURITY AUDIT"
      }
    },

    // Upload Area
    upload: {
      title: "Metadata Analysis",
      analyzing: "Analyzing file...",
      analyzingDescription: "Extracting metadata and detecting threats",
      completed: "Analysis completed",
      file: "File:",
      size: "Size:",
      risk: "Risk:",
      viewAnalysis: "View complete analysis",
      analyzeAnother: "Analyze another file"
    },

    // Technical Overview
    technicalOverview: {
      title: "Technical Overview",
      subtitle: "Advanced capabilities for forensic analysis and threat detection",
      capabilities: {
        metadata: {
          title: "Advanced Metadata Analysis",
          description: "Deep extraction of hidden information in digital files with automated forensic analysis",
          features: [
            "EXIF, XMP, IPTC metadata",
            "Camera and GPS information",
            "Creation and modification data",
            "Software usage information",
            "Printer and system data"
          ]
        },
        threats: {
          title: "Real-time Threat Detection",
          description: "Automatic identification of malicious patterns and hidden vulnerabilities",
          features: [
            "Malware signature analysis",
            "Malicious code detection",
            "Vulnerability identification",
            "Suspicious behavior analysis",
            "Real-time alerts"
          ]
        },
        fingerprinting: {
          title: "Organization Fingerprinting",
          description: "Complete mapping of organizational digital infrastructures and assets",
          features: [
            "Subdomain discovery",
            "Infrastructure mapping",
            "Technology identification",
            "Digital footprint analysis",
            "Critical asset mapping"
          ]
        },
        integration: {
          title: "Security Tools Integration",
          description: "Full compatibility with professional pentesting and analysis tools",
          features: [
            "Burp Suite integration",
            "Metasploit compatibility",
            "APIs for custom tools",
            "Multi-format data export",
            "SIEM and SOAR integration"
          ]
        }
      },
      additionalFeatures: {
        title: "Specialized Features",
        subtitle: "Advanced features for forensic analysis and security auditing",
        items: [
          "Google Hacking and Bing Hacking",
          "Office document discovery",
          "PDF and Office document analysis",
          "Image metadata extraction",
          "Sensitive information detection",
          "Compressed file analysis",
          "Hidden malware identification",
          "Network and subdomain mapping",
          "Log and event analysis"
        ]
      }
    },

    // Roadmap
    roadmap: {
      title: "Technology Roadmap",
      subtitle: "Continuous evolution of capabilities to stay ahead of emerging threats",
      phases: {
        current: "In Progress",
        planned: "Planned",
        completed: "Completed"
      },
      callToAction: {
        title: "Join the Future of Intelligence",
        description: "Spect3 is designed to evolve with emerging threats. Our roadmap reflects years of research in collaboration with leading intelligence centers worldwide.",
        button: "Request Personalized Demo"
      }
    },

    // Authentication
    auth: {
      login: {
        title: "Secure Access",
        subtitle: "Security and threat detection platform",
        email: "Email",
        password: "Password",
        passwordPlaceholder: "Enter your password",
        loginButton: "Access Spect3",
        authenticating: "Authenticating...",
        invalidCredentials: "Invalid credentials. Please try again.",
        errorOccurred: "An error occurred. Please try again.",
        demoCredentials: "Demo credentials: agent@spect3.com / demo123"
      },
      register: {
        title: "Spect3 Registration",
        corporateEmail: "Corporate Email",
        emailPlaceholder: "agent@organization.com",
        password: "Password",
        passwordPlaceholder: "••••••••",
        organization: "Organization",
        organizationPlaceholder: "National Intelligence Center",
        sector: "Sector",
        selectSector: "Select sector",
        sectors: {
          intelligence: "Intelligence Center",
          military: "Armed Forces",
          ngo: "NGO / Civil Organization",
          political: "Political Party",
          corporate: "Private Company",
          government: "Government / Administration"
        },
        createAccountButton: "Create Account and Access",
        termsText: "By registering, you accept our terms of service and privacy policy. Spect3 complies with military security standards."
      },
      navigation: {
        alreadyHaveAccount: "I already have an account",
        back: "← Back"
      }
    },

    // Footer
    footer: {
      copyright: "© 2025 Spect3 Intelligence Platform. All rights reserved.",
      language: "Language:",
      languages: {
        es: "Español",
        en: "English"
      }
    }
  }
}

// Language detection utility
export function detectLanguage(): Language {
  if (typeof window === 'undefined') return 'es' // Default for SSR
  
  const browserLang = navigator.language.toLowerCase()
  if (browserLang.startsWith('en')) return 'en'
  return 'es'
}

// Get translation helper
export function getTranslation(lang: Language, key: string): any {
  const keys = key.split('.')
  let value: any = translations[lang]
  
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k]
    } else {
      return key // Return key if translation not found
    }
  }
  
  return value
} 