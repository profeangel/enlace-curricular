window.ENLACE_CURRICULAR_DATASETS = window.ENLACE_CURRICULAR_DATASETS || {};
window.ENLACE_CURRICULAR_RELACIONES = window.ENLACE_CURRICULAR_RELACIONES || {};
window.ENLACE_CURRICULAR_CATALOGO = {
  "meta": {
    "version": "1.0",
    "fecha_actualizacion": "2026-12-05",
    "pais": "Chile",
    "marco": "Bases Curriculares MINEDUC — Plan de Formación General (1° Básico a 4° Medio)",
    "notas": "Catálogo maestro multi-asignatura y multi-ciclo de Enlace Curricular."
  },
  "niveles_oficiales": [
    {
      "id": "1B",
      "nombre": "1° Básico",
      "corto": "1°B",
      "ciclo": "1B_6B",
      "etapa": "Básica 1°–6°"
    },
    {
      "id": "2B",
      "nombre": "2° Básico",
      "corto": "2°B",
      "ciclo": "1B_6B",
      "etapa": "Básica 1°–6°"
    },
    {
      "id": "3B",
      "nombre": "3° Básico",
      "corto": "3°B",
      "ciclo": "1B_6B",
      "etapa": "Básica 1°–6°"
    },
    {
      "id": "4B",
      "nombre": "4° Básico",
      "corto": "4°B",
      "ciclo": "1B_6B",
      "etapa": "Básica 1°–6°"
    },
    {
      "id": "5B",
      "nombre": "5° Básico",
      "corto": "5°B",
      "ciclo": "1B_6B",
      "etapa": "Básica 1°–6°"
    },
    {
      "id": "6B",
      "nombre": "6° Básico",
      "corto": "6°B",
      "ciclo": "1B_6B",
      "etapa": "Básica 1°–6°"
    },
    {
      "id": "7B",
      "nombre": "7° Básico",
      "corto": "7°B",
      "ciclo": "7B_2M",
      "etapa": "Básica 7°–8°"
    },
    {
      "id": "8B",
      "nombre": "8° Básico",
      "corto": "8°B",
      "ciclo": "7B_2M",
      "etapa": "Básica 7°–8°"
    },
    {
      "id": "1M",
      "nombre": "1° Medio",
      "corto": "1°M",
      "ciclo": "7B_2M",
      "etapa": "Media 1°–2°"
    },
    {
      "id": "2M",
      "nombre": "2° Medio",
      "corto": "2°M",
      "ciclo": "7B_2M",
      "etapa": "Media 1°–2°"
    },
    {
      "id": "3M",
      "nombre": "3° Medio",
      "corto": "3°M",
      "ciclo": "3M_4M",
      "etapa": "Media 3°–4°"
    },
    {
      "id": "4M",
      "nombre": "4° Medio",
      "corto": "4°M",
      "ciclo": "3M_4M",
      "etapa": "Media 3°–4°"
    }
  ],
  "catalogo_pruebas": {
    "PAES_M1": {
      "id": "PAES_M1",
      "etiqueta": "PAES M1",
      "chip": "M1",
      "descripcion_ayuda": "Destaca los contenidos incluidos en el temario oficial de la PAES Competencia Matemática 1 (base común hasta 2° Medio).",
      "campo_filtro": "paes_m1"
    },
    "PAES_M2": {
      "id": "PAES_M2",
      "etiqueta": "PAES M2",
      "chip": "M2",
      "descripcion_ayuda": "Destaca todos los objetivos evaluados en la PAES Competencia Matemática 2, incluyendo los temas compartidos con M1 y sus ampliaciones.",
      "campo_filtro": "paes_m2"
    },
    "SOLO_M2": {
      "id": "SOLO_M2",
      "etiqueta": "Adicionales M2",
      "chip": "Solo M2",
      "descripcion_ayuda": "Filtra exclusivamente los contenidos propios de PAES M2 o las ampliaciones que profundizan temarios de M1.",
      "campo_filtro": "solo_paes_m2"
    },
    "PAES_CL": {
      "id": "PAES_CL",
      "etiqueta": "PAES Competencia Lectora",
      "chip": "PAES CL",
      "descripcion_ayuda": "Destaca los objetivos alineados al temario oficial de la PAES Competencia Lectora.",
      "campo_filtro": "evaluaciones"
    },
    "PAES_CS": {
      "id": "PAES_CS",
      "etiqueta": "PAES Ciencias",
      "chip": "PAES Cs.",
      "descripcion_ayuda": "Destaca los objetivos evaluados en la PAES Electiva de Ciencias (Biología, Física, Química y Módulo Técnico Profesional).",
      "campo_filtro": "evaluaciones"
    },
    "PAES_HYCS": {
      "id": "PAES_HYCS",
      "etiqueta": "PAES Historia y Cs. Sociales",
      "chip": "PAES Hist.",
      "descripcion_ayuda": "Destaca los objetivos evaluados en la PAES Electiva de Historia y Ciencias Sociales.",
      "campo_filtro": "evaluaciones"
    },
    "SIMCE": {
      "id": "SIMCE",
      "etiqueta": "SIMCE",
      "chip": "SIMCE",
      "descripcion_ayuda": "Muestra los objetivos directamente evaluados en SIMCE (8° Básico y 2° Medio) o que constituyen base directa para esa medición.",
      "campo_filtro": "simce"
    }
  },
  "asignaturas": [
    {
      "id": "matematica",
      "nombre": "Matemática",
      "nombre_corto": "Matemática",
      "estado": "activo",
      "color": "#1d4ed8",
      "niveles_aplicables": [
        "1B",
        "2B",
        "3B",
        "4B",
        "5B",
        "6B",
        "7B",
        "8B",
        "1M",
        "2M",
        "3M",
        "4M"
      ],
      "tramos": {
        "1B_6B": {
          "estado": "pendiente",
          "oas": 0
        },
        "7B_2M": {
          "estado": "activo",
          "oas": 63
        },
        "3M_4M": {
          "estado": "activo",
          "oas": 8
        }
      },
      "pruebas_disponibles": [
        "PAES_M1",
        "PAES_M2",
        "SOLO_M2",
        "SIMCE"
      ],
      "archivo_base": "data/base_curricular_7B_4M.js",
      "archivo_relaciones": "data/relaciones_orden.js"
    },
    {
      "id": "lengua_y_literatura",
      "nombre": "Lenguaje / Lengua y Literatura",
      "nombre_corto": "Lenguaje",
      "estado": "pendiente",
      "color": "#9f1239",
      "niveles_aplicables": [
        "1B",
        "2B",
        "3B",
        "4B",
        "5B",
        "6B",
        "7B",
        "8B",
        "1M",
        "2M",
        "3M",
        "4M"
      ],
      "tramos": {
        "1B_6B": {
          "estado": "pendiente",
          "oas": 0
        },
        "7B_2M": {
          "estado": "pendiente",
          "oas": 0
        },
        "3M_4M": {
          "estado": "pendiente",
          "oas": 0
        }
      },
      "pruebas_disponibles": [
        "PAES_CL",
        "SIMCE"
      ],
      "archivo_base": null,
      "archivo_relaciones": null
    },
    {
      "id": "ciencias_naturales",
      "nombre": "Ciencias Naturales",
      "nombre_corto": "Ciencias",
      "estado": "pendiente",
      "color": "#047857",
      "niveles_aplicables": [
        "1B",
        "2B",
        "3B",
        "4B",
        "5B",
        "6B",
        "7B",
        "8B",
        "1M",
        "2M"
      ],
      "nota_tramos": "En 3° y 4° Medio continúa en Plan Común como Ciencias para la Ciudadanía.",
      "tramos": {
        "1B_6B": {
          "estado": "pendiente",
          "oas": 0
        },
        "7B_2M": {
          "estado": "pendiente",
          "oas": 0
        }
      },
      "pruebas_disponibles": [
        "PAES_CS",
        "SIMCE"
      ],
      "archivo_base": null,
      "archivo_relaciones": null
    },
    {
      "id": "historia_geografia_cs",
      "nombre": "Historia, Geografía y Cs. Sociales",
      "nombre_corto": "Historia",
      "estado": "pendiente",
      "color": "#b45309",
      "niveles_aplicables": [
        "1B",
        "2B",
        "3B",
        "4B",
        "5B",
        "6B",
        "7B",
        "8B",
        "1M",
        "2M"
      ],
      "tramos": {
        "1B_6B": {
          "estado": "pendiente",
          "oas": 0
        },
        "7B_2M": {
          "estado": "pendiente",
          "oas": 0
        }
      },
      "pruebas_disponibles": [
        "PAES_HYCS",
        "SIMCE"
      ],
      "archivo_base": null,
      "archivo_relaciones": null
    },
    {
      "id": "ingles",
      "nombre": "Idioma Extranjero: Inglés",
      "nombre_corto": "Inglés",
      "estado": "pendiente",
      "color": "#0369a1",
      "niveles_aplicables": [
        "1B",
        "2B",
        "3B",
        "4B",
        "5B",
        "6B",
        "7B",
        "8B",
        "1M",
        "2M",
        "3M",
        "4M"
      ],
      "tramos": {
        "1B_6B": {
          "estado": "pendiente",
          "oas": 0
        },
        "7B_2M": {
          "estado": "pendiente",
          "oas": 0
        },
        "3M_4M": {
          "estado": "pendiente",
          "oas": 0
        }
      },
      "pruebas_disponibles": [],
      "archivo_base": null,
      "archivo_relaciones": null
    },
    {
      "id": "educacion_ciudadana",
      "nombre": "Educación Ciudadana",
      "nombre_corto": "Ed. Ciudadana",
      "estado": "pendiente",
      "color": "#4338ca",
      "niveles_aplicables": [
        "3M",
        "4M"
      ],
      "tramos": {
        "3M_4M": {
          "estado": "pendiente",
          "oas": 0
        }
      },
      "pruebas_disponibles": [],
      "archivo_base": null,
      "archivo_relaciones": null
    },
    {
      "id": "filosofia",
      "nombre": "Filosofía",
      "nombre_corto": "Filosofía",
      "estado": "pendiente",
      "color": "#6d28d9",
      "niveles_aplicables": [
        "3M",
        "4M"
      ],
      "tramos": {
        "3M_4M": {
          "estado": "pendiente",
          "oas": 0
        }
      },
      "pruebas_disponibles": [],
      "archivo_base": null,
      "archivo_relaciones": null
    },
    {
      "id": "artes",
      "nombre": "Artes Visuales y Música",
      "nombre_corto": "Artes",
      "estado": "pendiente",
      "color": "#be185d",
      "niveles_aplicables": [
        "1B",
        "2B",
        "3B",
        "4B",
        "5B",
        "6B",
        "7B",
        "8B",
        "1M",
        "2M"
      ],
      "tramos": {
        "1B_6B": {
          "estado": "pendiente",
          "oas": 0
        },
        "7B_2M": {
          "estado": "pendiente",
          "oas": 0
        }
      },
      "pruebas_disponibles": [],
      "archivo_base": null,
      "archivo_relaciones": null
    },
    {
      "id": "educacion_fisica",
      "nombre": "Educación Física y Salud",
      "nombre_corto": "Ed. Física",
      "estado": "pendiente",
      "color": "#15803d",
      "niveles_aplicables": [
        "1B",
        "2B",
        "3B",
        "4B",
        "5B",
        "6B",
        "7B",
        "8B",
        "1M",
        "2M"
      ],
      "tramos": {
        "1B_6B": {
          "estado": "pendiente",
          "oas": 0
        },
        "7B_2M": {
          "estado": "pendiente",
          "oas": 0
        }
      },
      "pruebas_disponibles": [],
      "archivo_base": null,
      "archivo_relaciones": null
    },
    {
      "id": "tecnologia",
      "nombre": "Tecnología",
      "nombre_corto": "Tecnología",
      "estado": "pendiente",
      "color": "#334155",
      "niveles_aplicables": [
        "1B",
        "2B",
        "3B",
        "4B",
        "5B",
        "6B",
        "7B",
        "8B",
        "1M",
        "2M"
      ],
      "tramos": {
        "1B_6B": {
          "estado": "pendiente",
          "oas": 0
        },
        "7B_2M": {
          "estado": "pendiente",
          "oas": 0
        }
      },
      "pruebas_disponibles": [],
      "archivo_base": null,
      "archivo_relaciones": null
    },
    {
      "id": "orientacion",
      "nombre": "Orientación",
      "nombre_corto": "Orientación",
      "estado": "pendiente",
      "color": "#0f766e",
      "niveles_aplicables": [
        "1B",
        "2B",
        "3B",
        "4B",
        "5B",
        "6B",
        "7B",
        "8B",
        "1M",
        "2M"
      ],
      "tramos": {
        "1B_6B": {
          "estado": "pendiente",
          "oas": 0
        },
        "7B_2M": {
          "estado": "pendiente",
          "oas": 0
        }
      },
      "pruebas_disponibles": [],
      "archivo_base": null,
      "archivo_relaciones": null
    }
  ]
};
