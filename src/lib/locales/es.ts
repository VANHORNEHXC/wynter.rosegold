import type { Dictionary } from './en';

export const es: Dictionary = {
  language: 'Idioma',
  skip: 'Saltar al contenido',

  nav: {
    work: 'Proyectos',
    studio: 'Estudio',
    instagram: 'Instagram',
    start: 'Iniciar un proyecto',
    enquire: 'Consultar',
  },

  footer: {
    blurb:
      'Interiores para viviendas y espacios de trabajo, desde el plano hasta el último detalle.',
    enquiries: 'Consultas',
    studio: 'El estudio',
    sendBrief: 'Enviar un brief de proyecto',
    credit: 'Arquitectura, interiores y ejecución de proyecto',
  },

  home: {
    start: 'Iniciar un proyecto',
    seeWork: 'Ver los proyectos',
    whatsapp: 'WhatsApp',
    selectedWork: 'Proyectos seleccionados',
    allProjects: 'Todos los proyectos',
    studioLink: 'Más sobre el estudio',
    enquiryA: 'Háblame del',
    enquiryB: 'proyecto.',
    enquiryBody:
      'Un brief corto, algunas fotografías si las tienes y una idea aproximada del presupuesto.',
    enquiryWhatsapp:
      'Si el correo no es lo tuyo, WhatsApp funciona igual de bien.',
    orWrite: 'O escribe a',
  },

  work: {
    metaTitle: 'Proyectos',
    metaDescription:
      'Proyectos residenciales, de interiorismo y de rehabilitación seleccionados.',
    title: 'Proyectos seleccionados.',
    lede: (count: number) =>
      `${count} proyectos hasta ahora, fotografiados a medida que se terminan.`,
    ledeEmpty:
      'El nuevo trabajo aparecerá aquí a medida que se termine cada proyecto.',
    index: 'Índice de proyectos',
    indexLabel: 'Índice de proyectos',
    indexBlurb:
      'Cada proyecto empieza por su lugar, por las personas que lo habitarán y por los detalles que lo hacen perdurar.',
    viewProject: 'Ver proyecto',
    services: 'Servicios',
    servicesHeading: 'Lo que hacemos.',
    servicesLede:
      'Desde el primer plano hasta la última visita de obra, el mismo cuidado acompaña cada etapa.',
    start: 'Iniciar un proyecto',
  },

  project: {
    all: 'Todos los proyectos',
    location: 'Ubicación',
    year: 'Año',
    discipline: 'Disciplina',
    next: 'Siguiente proyecto:',
    cta: 'Iniciar un proyecto así',
  },

  contact: {
    metaTitle: 'Contacto',
    metaDescription:
      'Datos de contacto del estudio y cómo empezar un proyecto.',
    heading: 'Dos formas de empezar.',
    ledeWhatsapp:
      'Envía un brief de proyecto o empieza una conversación por WhatsApp.',
    ledeEmail: 'Envía un brief de proyecto o escribe directamente al estudio.',
    sendBrief: 'Enviar un brief',
    sendBriefBody:
      'Nombre, ubicación, superficie aproximada, rango de presupuesto y unas frases. Adjunta fotografías, un plano o un levantamiento si los tienes. Recibes un número de referencia al instante.',
    openBrief: 'Abrir el brief',
    whatsapp: 'WhatsApp',
    email: 'Correo',
    whatsappBody:
      'Envía fotografías o una pregunta desde el teléfono si prefieres empezar por una conversación.',
    emailBody:
      'Envía un mensaje corto directamente al estudio si prefieres empezar por correo.',
    messageStudio: 'Escribir al estudio',
    emailStudio: 'Enviar un correo al estudio',
    labels: {
      email: 'Correo',
      phone: 'Teléfono',
      instagram: 'Instagram',
      studio: 'Estudio',
      hours: 'Horario',
    },
  },

  brief: {
    metaTitle: 'Iniciar un proyecto',
    metaDescription: 'Cuéntale a Wynter Rosegold tu proyecto, paso a paso.',
    enquiry: 'Consulta de proyecto',
    close: 'Cerrar',
    start: 'Iniciar un proyecto',
    successKicker: 'Tu brief está en camino',
    successHeading: 'Gracias. Ya ha llegado.',
    successRef: 'Tu referencia es',
    successKeep: 'Guárdala si quieres seguir la conversación.',
    continueWhatsapp: 'Continuar por WhatsApp',
    seeWork: 'Ver los proyectos',
    back: 'Atrás',
    next: 'Continuar',
    submit: 'Enviar el brief',
    steps: {
      type: {
        kicker: '01 / Tu proyecto',
        heading: '¿Qué te gustaría crear?',
        hint: 'Elige la opción más cercana. Los detalles los vemos juntos.',
        legend: 'Tipo de proyecto',
      },
      place: {
        kicker: '02 / El lugar',
        heading: '¿Dónde está el proyecto?',
        hint: 'Una ciudad o un barrio es suficiente por ahora. Este paso es opcional.',
        label: 'Ubicación',
        placeholder: 'Ciudad o barrio',
      },
      area: {
        kicker: '03 / El espacio',
        heading: '¿Cuál es la superficie aproximada?',
        hint: 'Una estimación es suficiente. También puedes dejarlo en blanco.',
        label: 'Superficie aproximada en pies cuadrados',
        placeholder: 'p. ej. 1200',
      },
      budget: {
        kicker: '04 / Presupuesto',
        heading: '¿Tienes un rango de presupuesto?',
        hint: 'Importes en USD. Elige uno si lo sabes o déjalo abierto.',
        legend: 'Rango de presupuesto',
      },
      timing: {
        kicker: '05 / Plazos',
        heading: '¿Cuándo te gustaría empezar?',
        hint: 'Nos basta con un plazo aproximado.',
        legend: 'Plazo preferido',
      },
      story: {
        kicker: '06 / Tus ideas',
        heading: 'Cuéntanos sobre el proyecto.',
        hint: '¿Qué existe ahora, qué debería cambiar y qué es lo más importante para ti?',
        label: 'Tu descripción',
        placeholder: 'Unas frases son suficientes para empezar.',
      },
      files: {
        kicker: '07 / Lo que tienes',
        heading: '¿Tienes fotos o planos para compartir?',
        hint: 'Opcional. Añade dibujos, fotografías o un levantamiento si los tienes.',
        label: 'Elegir archivos',
      },
      name: {
        kicker: '08 / Seguimos en contacto',
        heading: '¿Cómo te llamas?',
        hint: 'Para dirigirnos a ti como corresponde cuando respondamos.',
        label: 'Tu nombre',
        placeholder: 'Tu nombre',
      },
      email: {
        kicker: '09 / Seguimos en contacto',
        heading: '¿Dónde te respondemos?',
        hint: 'Usaremos tu correo solo para esta consulta.',
        label: 'Correo electrónico',
        placeholder: 'tu@ejemplo.com',
      },
      phone: {
        kicker: '10 / Un último detalle',
        heading: '¿Quieres dejar un número?',
        hint: 'El teléfono o WhatsApp es opcional. Con el correo basta para enviar tu brief.',
        label: 'Teléfono o WhatsApp',
        placeholder: 'Tu número de teléfono',
      },
    },
    fileList: 'Hasta 10 archivos, 50 MB cada uno. JPG, PNG, WebP, HEIC o PDF.',
    noscriptHeading: 'Iniciar un proyecto',
    noscriptBody: 'Para enviar un brief, escribe a',
    script: {
      projectType: 'Elige un tipo de proyecto para continuar.',
      message: 'Escribe al menos 20 caracteres sobre tu proyecto.',
      filesCount: 'Elige como máximo 10 archivos.',
      fileSize: 'Cada archivo debe pesar 50 MB o menos.',
      fileType: 'Elige archivos JPG, PNG, WebP, HEIC o PDF.',
      name: 'Escribe tu nombre.',
      email: 'Introduce un correo electrónico válido.',
      check: 'Revisa esta respuesta.',
      uploading: 'Subiendo {current} de {total}: {name}',
      sending: 'Enviando tu brief…',
      failure: 'Algo ha fallado. Inténtalo de nuevo.',
      failureEmail: 'Algo ha fallado. Escribe al estudio, por favor.',
    },
  },

  options: {
    projectTypes: {
      'New build': 'Obra nueva',
      Renovation: 'Reforma',
      'Interior design': 'Diseño de interiores',
      Commercial: 'Comercial',
      Other: 'Otro',
    },
    budgets: {
      '$1,000–$2,500': '$1,000–$2,500',
      '$2,500–$5,000': '$2,500–$5,000',
      '$5,000–$10,000': '$5,000–$10,000',
      '$10,000–$15,000': '$10,000–$15,000',
      '$15,000–$20,000': '$15,000–$20,000',
      '$20,000+': '$20,000+',
      'Not sure yet': 'Aún no lo sé',
    },
    timelines: {
      'As soon as possible': 'Cuanto antes',
      'Within 1 week': 'En 1 semana',
      'Within 15 days': 'En 15 días',
      'Within 1 month': 'En 1 mes',
      'Within 3 months': 'En 3 meses',
      'Within 6 months': 'En 6 meses',
      'Within 1 year': 'En 1 año',
    },
  },

  api: {
    badRequest: 'No se ha podido leer el envío.',
    check: 'Revisa el formulario e inténtalo de nuevo.',
    notConnected: 'El formulario aún no está conectado.',
    saveFailed: 'Algo ha fallado al guardar. Escribe al estudio, por favor.',
  },

  fieldErrors: {
    name: 'Dinos tu nombre',
    email: 'Un correo válido para poder responderte',
    message: 'Unas frases sobre el proyecto, por favor',
    generic: 'Revisa esta respuesta.',
  },

  serviceDetails: [
    ['Casas nuevas', 'Ampliaciones', 'Rehabilitación'],
    ['Distribución', 'Carpintería', 'Materiales y luz'],
    ['Documentación', 'Consultores', 'Visitas de obra'],
  ],

  settings: {
    tagline: 'Arquitectura e interiores',
    description:
      'Arquitectura e interiores diseñados habitación a habitación según cómo se vive una casa.',
    homeHeadline: 'Casas que\nsostienen una vida.',
    homeIntro: 'El plano empieza por cómo vives, no al revés.',
    homeStudioHeadline: 'Una casa a la vez.',
    homeStudioBody:
      'Desde el primer boceto hasta el día de la entrega de llaves, el mismo par de manos permanece en el proyecto. Menos casas, más atención a cada una: el detalle de la carpintería, cómo cae la luz a las cuatro de la tarde, ese rincón incómodo que todos intentan esconder.',
    serviceArchitectureTitle: 'Arquitectura',
    serviceArchitectureBody:
      'Casas nuevas, ampliaciones y ese trabajo estructural silencioso que devuelve la vida a un edificio antiguo.',
    serviceInteriorsTitle: 'Interiores',
    serviceInteriorsBody:
      'Planos, carpintería, materiales y luz, resueltos juntos en lugar de aplicados al final.',
    serviceDeliveryTitle: 'Ejecución',
    serviceDeliveryBody:
      'Documentación, consultores y visitas de obra, para que lo dibujado sea lo construido.',
  },
};
