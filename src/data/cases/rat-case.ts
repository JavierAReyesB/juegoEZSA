export const RAT_CASE_CONTENT = {
  id: "case-rats-001",
  title: "Caso práctico: Control de Ratas",
  description: "Gestiona una llamada real de un cliente con presencia de roedores y decide los pasos correctos.",
  estimatedMinutes: 8,
  steps: [
    {
      id: "s1",
      scene: "La empresa ACME (sector alimentos) reporta presencia de ratas en su almacén. Te llaman con urgencia para una visita.",
      question: "¿Cuál es el primer paso más adecuado al llegar?",
      options: [
        "Aplicar veneno de inmediato para ganar tiempo",
        "Inspeccionar el área y recopilar información del cliente",
        "Colocar trampas en todas las zonas sin preguntar"
      ],
      answer: "Inspeccionar el área y recopilar información del cliente",
      explanation: "La inspección y la entrevista inicial permiten entender focos, hábitos, horarios y riesgos antes de aplicar medidas."
    },
    {
      id: "s2",
      scene: "Durante la inspección observas excrementos de roedor cerca de la zona de carga y marcas de roído en cajas.",
      question: "¿Qué indica la evidencia encontrada?",
      options: [
        "Actividad reciente de roedores",
        "Actividad antigua y ya controlada",
        "No hay riesgo real"
      ],
      answer: "Actividad reciente de roedores",
      explanation: "Excrementos frescos y roído activo sugieren presencia reciente; se requieren acciones inmediatas y monitoreo."
    },
    {
      id: "s3",
      scene: "El cliente te pregunta si puede seguir almacenando alimentos en esa zona durante el proceso.",
      question: "¿Qué recomiendas?",
      options: [
        "Continuar normal, no afectará",
        "Retirar productos contaminados y aislar los restantes",
        "Usar repelente doméstico y seguir"
      ],
      answer: "Retirar productos contaminados y aislar los restantes",
      explanation: "Evitas contaminación cruzada, cumples APPCC/HACCP y reduces el acceso de roedores a alimento."
    },
    {
      id: "s4",
      scene: "Debes decidir medidas de control iniciales.",
      question: "¿Cuál acción es más adecuada?",
      options: [
        "Instalar estaciones cebaderas seguras y señalizadas",
        "Dejar rodenticida suelto en el suelo",
        "Usar solo ultrasonidos"
      ],
      answer: "Instalar estaciones cebaderas seguras y señalizadas",
      explanation: "Las estaciones protegen el cebo, evitan acceso no objetivo y facilitan monitoreo; es la práctica correcta."
    },
    {
      id: "s5",
      scene: "Detectas posibles puntos de acceso: holguras en puertas y rendijas en muelles de carga.",
      question: "¿Qué medida complementaria recomiendas?",
      options: [
        "Sellar accesos y mejorar barreras físicas",
        "Aplicar más cebo para compensar",
        "Esperar a ver si baja la actividad"
      ],
      answer: "Sellar accesos y mejorar barreras físicas",
      explanation: "La exclusión (sellado) es clave del control integrado; sin ello, la reinfestación es probable."
    },
    {
      id: "s6",
      scene: "Debes documentar la intervención para auditoría y seguimiento.",
      question: "¿Qué no puede faltar en el registro?",
      options: [
        "Tipo de cebo, ubicación de estaciones y lote/fecha del producto",
        "Solo la hora de llegada",
        "Un comentario genérico sin detalles"
      ],
      answer: "Tipo de cebo, ubicación de estaciones y lote/fecha del producto",
      explanation: "La trazabilidad (producto, lote, ubicación) es obligatoria para calidad, seguridad y cumplimiento normativo."
    },
    {
      id: "s7",
      scene: "Tras 7 días, vuelves para revisión. La actividad bajó, pero aún hay señales puntuales.",
      question: "¿Qué plan asegura el control a largo plazo?",
      options: [
        "Monitoreo periódico, rotación de cebos y verificación de sellados",
        "Reaplicar veneno semanalmente sin inspección",
        "Esperar nuevas quejas para intervenir"
      ],
      answer: "Monitoreo periódico, rotación de cebos y verificación de sellados",
      explanation: "El control integrado combina seguimiento, rotación para evitar acostumbramiento y mantenimiento de exclusiones."
    }
  ]
};