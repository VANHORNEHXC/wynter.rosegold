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

  cookies: {
    title: 'Cookies y visitas',
    body:
      'El sitio guarda tu elección de idioma y cuenta las visitas sin cookies para saber qué páginas se leen. Nada se vende ni se usa para publicidad.',
    accept: 'Permitir el recuento',
    decline: 'Solo lo necesario',
    policy: 'Leer la política de privacidad',
  },

  notFound: {
    metaTitle: 'Página no encontrada',
    metaDescription: 'Esa página no está aquí.',
    title: 'Esta página ya no está.',
    body:
      'Puede que la dirección sea antigua o que la página haya cambiado de nombre. Los proyectos y el estudio están a un clic.',
    home: 'Volver al inicio',
    work: 'Ver los proyectos',
    contact: 'Contactar con el estudio',
  },

  legal: {
    privacyLink: 'Privacidad',
    termsLink: 'Condiciones',
    updated: 'Última actualización: 6 de diciembre de 2026',
    privacy: {
      metaTitle: 'Política de privacidad',
      metaDescription:
        'Qué recoge este sitio, por qué se conserva y cómo pedir que se elimine.',
      title: 'Política de privacidad.',
      intro:
        'Este sitio recoge lo mínimo posible. Esta página explica qué se guarda, para qué y cómo pedir que se elimine.',
      sections: [
        {
          heading: 'Quién es responsable',
          paragraphs: [
            'Wynter Rosegold, estudio de arquitectura e interiores, es responsable de la información personal descrita aquí. Para cualquier cuestión sobre esta página, escribe a hello@wynterrosegold.com.',
          ],
        },
        {
          heading: 'Qué se recoge',
          paragraphs: [
            'Cuando envías un brief de proyecto: tu nombre, tu correo y, si lo eliges, tu teléfono, la ubicación del proyecto, la superficie aproximada, el rango de presupuesto, el plazo preferido y la descripción que escribes. Los archivos que adjuntas se guardan junto al brief.',
            'Cuando navegas: las páginas solicitadas, el tipo de navegador y una dirección IP acortada, que el proveedor de alojamiento conserva por seguridad y para contar visitas. El recuento no usa cookies y no crea un perfil tuyo.',
          ],
        },
        {
          heading: 'Para qué se usa',
          paragraphs: [
            'Para leer y responder tu consulta, para preparar una propuesta si el proyecto sigue adelante, para mantener el sitio funcionando y seguro y para saber aproximadamente cuánta gente lo lee. Nada se vende ni se usa para publicidad.',
          ],
        },
        {
          heading: 'Base del tratamiento',
          paragraphs: [
            'Tu consulta se atiende porque nos la has pedido y porque responderla es de interés legítimo del estudio. Los registros de seguridad se apoyan en la misma base. Nada más se trata sin tu consentimiento.',
          ],
        },
        {
          heading: 'Cookies y almacenamiento del navegador',
          paragraphs: [
            'Una cookie, wr_lang, recuerda si elegiste inglés, español o francés. Tu respuesta al aviso de cookies se guarda en el almacenamiento local de este navegador, no en nuestro servidor. La cookie de acceso del estudio, wr_admin, solo existe para la cuenta del propio estudio. Las visitas se cuentan sin cookies.',
          ],
        },
        {
          heading: 'Quién más lo ve',
          paragraphs: [
            'El sitio funciona en Vercel, los briefs se guardan en una base de datos Neon Postgres, los adjuntos en Vercel Blob y los correos de aviso se envían con Resend. Todos actúan siguiendo las instrucciones del estudio. Si decides continuar la conversación por WhatsApp, ese mensaje se rige por las condiciones de WhatsApp.',
          ],
        },
        {
          heading: 'Cuánto tiempo se conserva',
          paragraphs: [
            'Las consultas se conservan hasta 24 meses después de la última respuesta, o durante el proyecto y el plazo exigido después. Los adjuntos se eliminan con la consulta. Los registros de seguridad se conservan durante un periodo corto por el proveedor de alojamiento.',
          ],
        },
        {
          heading: 'Tus derechos',
          paragraphs: [
            'Puedes pedir una copia de lo que se guarda sobre ti, su corrección o supresión, limitar u oponerte a su uso o solicitar su portabilidad. Escribe a hello@wynterrosegold.com y tendrás respuesta en un mes. También puedes reclamar ante la autoridad de protección de datos de tu país.',
          ],
        },
        {
          heading: 'Seguridad',
          paragraphs: [
            'El sitio se sirve por HTTPS. El administrador del estudio está protegido por contraseña y una sesión firmada, y el acceso a la base de datos y al almacenamiento de archivos está limitado al estudio.',
          ],
        },
        {
          heading: 'Cambios',
          paragraphs: [
            'Si esta política cambia, la fecha del encabezado cambia con ella.',
          ],
        },
      ],
    },
    terms: {
      metaTitle: 'Términos y condiciones',
      metaDescription:
        'Las bases con las que se publica este sitio y se reciben consultas.',
      title: 'Términos y condiciones.',
      intro:
        'Las reglas que se aplican al leer este sitio y al enviar una consulta de proyecto al estudio.',
      sections: [
        {
          heading: 'Sobre estas condiciones',
          paragraphs: [
            'Este sitio lo publica Wynter Rosegold. Usarlo supone aceptar estas condiciones. Si no las aceptas, no uses el sitio.',
          ],
        },
        {
          heading: 'Información, no una oferta',
          paragraphs: [
            'Los proyectos mostrados son un portafolio. Nada de lo aquí publicado es una cotización, un precio, una garantía de disponibilidad ni asesoramiento profesional. El trabajo pasado no promete que pueda asumirse un proyecto similar.',
          ],
        },
        {
          heading: 'Consultas y briefs',
          paragraphs: [
            'Enviar un brief no crea un contrato ni compromete a ninguna de las partes. El número de referencia solo confirma que el brief ha llegado. El estudio puede rechazar un proyecto y lo dirá. Los briefs se tratan como confidenciales; no envíes material que no tengas derecho a compartir.',
          ],
        },
        {
          heading: 'Honorarios y encargos',
          paragraphs: [
            'El alcance, los honorarios, las fases y los plazos se acuerdan en una propuesta escrita y un contrato firmado. Ninguna cifra de este sitio es un precio y ningún proyecto empieza antes de ese acuerdo.',
          ],
        },
        {
          heading: 'Propiedad intelectual',
          paragraphs: [
            'El nombre, los textos, las fotografías, los planos y el diseño de este sitio pertenecen al estudio o a quienes los licenciaron. Puedes leer el sitio y compartir enlaces. Reproducirlo o usar sus imágenes comercialmente requiere permiso escrito. Las fotografías de viviendas terminadas se publican con el acuerdo del cliente.',
          ],
        },
        {
          heading: 'Uso aceptable',
          paragraphs: [
            'No intentes acceder al administrador del estudio, extraer el sitio de forma automatizada hasta degradarlo, enviar material ilícito o engañoso ni hacerte pasar por otra persona.',
          ],
        },
        {
          heading: 'Servicios de terceros',
          paragraphs: [
            'Los enlaces a Instagram, WhatsApp y proveedores de correo llevan a servicios con sus propias condiciones y políticas de privacidad.',
          ],
        },
        {
          heading: 'Responsabilidad',
          paragraphs: [
            'El sitio se ofrece tal cual. Puede no estar disponible o contener un error, y el estudio no promete que siempre sea accesible. En la medida que la ley permita, el estudio no responde de daños indirectos derivados del uso del sitio. Nada de esto limita la responsabilidad por fraude, por muerte o daños personales, ni ningún derecho que la ley no permita limitar.',
          ],
        },
        {
          heading: 'Privacidad',
          paragraphs: [
            'La información personal se trata como se describe en la política de privacidad.',
          ],
        },
        {
          heading: 'Ley aplicable y cambios',
          paragraphs: [
            'Estas condiciones se rigen por la ley del lugar donde el estudio tiene su establecimiento, cuyos tribunales son competentes, sin privarte de la protección de las normas imperativas de tu país. Si las condiciones cambian, la fecha del encabezado cambia con ellas.',
          ],
        },
      ],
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
    tooMany: 'Demasiados envíos desde este dispositivo. Inténtalo más tarde o escribe al estudio.',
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
