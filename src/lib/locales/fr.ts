import type { Dictionary } from './en';

export const fr: Dictionary = {
  language: 'Langue',
  skip: 'Aller au contenu',

  nav: {
    work: 'Projets',
    studio: 'Studio',
    instagram: 'Instagram',
    start: 'Démarrer un projet',
    enquire: 'Demander',
  },

  footer: {
    blurb:
      'Des intérieurs pour les maisons et les espaces de travail, du plan au dernier détail.',
    enquiries: 'Demandes',
    studio: 'Le studio',
    sendBrief: 'Envoyer un brief de projet',
    credit: 'Architecture, intérieurs et suivi de chantier',
  },

  home: {
    start: 'Démarrer un projet',
    seeWork: 'Voir les projets',
    whatsapp: 'WhatsApp',
    selectedWork: 'Projets sélectionnés',
    allProjects: 'Tous les projets',
    studioLink: 'En savoir plus sur le studio',
    enquiryA: 'Parlez-moi du',
    enquiryB: 'projet.',
    enquiryBody:
      'Un brief court, quelques photographies si vous en avez, et une idée approximative du budget.',
    enquiryWhatsapp:
      'Si l’email n’est pas votre outil, WhatsApp fonctionne tout aussi bien.',
    orWrite: 'Ou écrivez à',
  },

  work: {
    metaTitle: 'Projets',
    metaDescription:
      'Projets résidentiels, d’intérieurs et de réhabilitation sélectionnés.',
    title: 'Projets sélectionnés.',
    lede: (count: number) =>
      `${count} projets à ce jour, photographiés au fur et à mesure.`,
    ledeEmpty: 'Les nouveaux projets apparaîtront ici au fur et à mesure.',
    index: 'Index des projets',
    indexLabel: 'Index des projets',
    indexBlurb:
      'Chaque projet commence par son site, par les personnes qui l’habiteront et par les détails qui le feront durer.',
    viewProject: 'Voir le projet',
    services: 'Services',
    servicesHeading: 'Ce que nous faisons.',
    servicesLede:
      'Du premier plan à la dernière visite de chantier, le même soin accompagne chaque étape.',
    start: 'Démarrer un projet',
  },

  project: {
    all: 'Tous les projets',
    location: 'Lieu',
    year: 'Année',
    discipline: 'Discipline',
    next: 'Projet suivant :',
    cta: 'Démarrer un projet similaire',
  },

  contact: {
    metaTitle: 'Contact',
    metaDescription:
      'Coordonnées du studio et comment démarrer un projet.',
    heading: 'Deux façons de commencer.',
    ledeWhatsapp:
      'Envoyez un brief de projet ou commencez la conversation sur WhatsApp.',
    ledeEmail: 'Envoyez un brief de projet ou écrivez directement au studio.',
    sendBrief: 'Envoyer un brief',
    sendBriefBody:
      'Nom, lieu, surface approximative, fourchette de budget et quelques phrases. Joignez des photographies, un plan ou un relevé si vous en avez. Vous recevez immédiatement un numéro de référence.',
    openBrief: 'Ouvrir le brief',
    whatsapp: 'WhatsApp',
    email: 'Email',
    whatsappBody:
      'Envoyez des photographies ou une question depuis votre téléphone si vous préférez commencer par une conversation.',
    emailBody:
      'Envoyez un court message au studio si vous préférez commencer par email.',
    messageStudio: 'Écrire au studio',
    emailStudio: 'Envoyer un email au studio',
    labels: {
      email: 'Email',
      phone: 'Téléphone',
      instagram: 'Instagram',
      studio: 'Studio',
      hours: 'Horaires',
    },
  },

  brief: {
    metaTitle: 'Démarrer un projet',
    metaDescription:
      'Racontez votre projet à Wynter Rosegold, étape par étape.',
    enquiry: 'Demande de projet',
    close: 'Fermer',
    start: 'Démarrer un projet',
    successKicker: 'Votre brief est en route',
    successHeading: 'Merci. Il est bien arrivé.',
    successRef: 'Votre référence est',
    successKeep: 'Conservez-la si vous souhaitez poursuivre la conversation.',
    continueWhatsapp: 'Continuer sur WhatsApp',
    seeWork: 'Voir les projets',
    back: 'Retour',
    next: 'Continuer',
    submit: 'Envoyer le brief',
    steps: {
      type: {
        kicker: '01 / Votre projet',
        heading: 'Que souhaitez-vous créer ?',
        hint: 'Choisissez ce qui s’en approche le plus. Nous préciserons les détails ensemble.',
        legend: 'Type de projet',
      },
      place: {
        kicker: '02 / Le lieu',
        heading: 'Où se trouve le projet ?',
        hint: 'Une ville ou un quartier suffit pour l’instant. Cette étape est facultative.',
        label: 'Lieu',
        placeholder: 'Ville ou quartier',
      },
      area: {
        kicker: '03 / L’espace',
        heading: 'Quelle est la surface approximative ?',
        hint: 'Une estimation suffit. Vous pouvez aussi laisser ce champ vide.',
        label: 'Surface approximative en pieds carrés',
        placeholder: 'p. ex. 1200',
      },
      budget: {
        kicker: '04 / Budget',
        heading: 'Avez-vous une fourchette de budget ?',
        hint: 'Montants en USD. Choisissez-en une si vous la connaissez, ou laissez ouvert.',
        legend: 'Fourchette de budget',
      },
      timing: {
        kicker: '05 / Délais',
        heading: 'Quand souhaitez-vous commencer ?',
        hint: 'Un délai approximatif nous suffit.',
        legend: 'Délai souhaité',
      },
      story: {
        kicker: '06 / Vos idées',
        heading: 'Parlez-nous du projet.',
        hint: 'Ce qui existe aujourd’hui, ce qui devrait changer et ce qui compte le plus pour vous ?',
        label: 'Votre description',
        placeholder: 'Quelques phrases suffisent pour commencer.',
      },
      files: {
        kicker: '07 / Ce que vous avez',
        heading: 'Des photos ou des plans à partager ?',
        hint: 'Facultatif. Ajoutez des dessins, des photographies ou un relevé si vous en avez.',
        label: 'Choisir des fichiers',
      },
      name: {
        kicker: '08 / Restons en contact',
        heading: 'Comment vous appelez-vous ?',
        hint: 'Pour vous adresser la parole comme il se doit dans notre réponse.',
        label: 'Votre nom',
        placeholder: 'Votre nom',
      },
      email: {
        kicker: '09 / Restons en contact',
        heading: 'Où devons-nous vous répondre ?',
        hint: 'Nous utiliserons votre email uniquement pour cette demande.',
        label: 'Adresse email',
        placeholder: 'vous@exemple.com',
      },
      phone: {
        kicker: '10 / Un dernier détail',
        heading: 'Souhaitez-vous laisser un numéro ?',
        hint: 'Le téléphone ou WhatsApp est facultatif. L’email suffit pour envoyer votre brief.',
        label: 'Téléphone ou WhatsApp',
        placeholder: 'Votre numéro de téléphone',
      },
    },
    fileList:
      'Jusqu’à 10 fichiers, 50 Mo chacun. JPG, PNG, WebP, HEIC ou PDF.',
    noscriptHeading: 'Démarrer un projet',
    noscriptBody: 'Pour envoyer un brief, écrivez à',
    script: {
      projectType: 'Choisissez un type de projet pour continuer.',
      message: 'Écrivez au moins 20 caractères sur votre projet.',
      filesCount: 'Choisissez 10 fichiers au maximum.',
      fileSize: 'Chaque fichier doit peser 50 Mo ou moins.',
      fileType: 'Choisissez des fichiers JPG, PNG, WebP, HEIC ou PDF.',
      name: 'Indiquez votre nom.',
      email: 'Saisissez une adresse email valide.',
      check: 'Vérifiez cette réponse.',
      uploading: 'Envoi de {current} sur {total} : {name}',
      sending: 'Envoi de votre brief…',
      failure: 'Une erreur est survenue. Veuillez réessayer.',
      failureEmail: 'Une erreur est survenue. Écrivez plutôt au studio.',
    },
  },

  options: {
    projectTypes: {
      'New build': 'Construction neuve',
      Renovation: 'Rénovation',
      'Interior design': 'Design d’intérieur',
      Commercial: 'Commercial',
      Other: 'Autre',
    },
    budgets: {
      '$1,000–$2,500': '$1,000–$2,500',
      '$2,500–$5,000': '$2,500–$5,000',
      '$5,000–$10,000': '$5,000–$10,000',
      '$10,000–$15,000': '$10,000–$15,000',
      '$15,000–$20,000': '$15,000–$20,000',
      '$20,000+': '$20,000+',
      'Not sure yet': 'Pas encore sûr',
    },
    timelines: {
      'As soon as possible': 'Dès que possible',
      'Within 1 week': 'Sous 1 semaine',
      'Within 15 days': 'Sous 15 jours',
      'Within 1 month': 'Sous 1 mois',
      'Within 3 months': 'Sous 3 mois',
      'Within 6 months': 'Sous 6 mois',
      'Within 1 year': 'Sous 1 an',
    },
  },

  api: {
    badRequest: 'Cette demande n’a pas pu être lue.',
    check: 'Vérifiez le formulaire et réessayez.',
    notConnected: 'Le formulaire n’est pas encore connecté.',
    saveFailed:
      'Une erreur est survenue lors de l’enregistrement. Écrivez plutôt au studio.',
  },

  fieldErrors: {
    name: 'Indiquez votre nom',
    email: 'Une adresse email valide, pour vous répondre',
    message: 'Quelques phrases sur le projet, s’il vous plaît',
    generic: 'Vérifiez cette réponse.',
  },

  serviceDetails: [
    ['Maisons neuves', 'Extensions', 'Réhabilitation'],
    ['Plans', 'Menuiserie', 'Matériaux et lumière'],
    ['Documentation', 'Bureaux d’études', 'Visites de chantier'],
  ],

  settings: {
    tagline: 'Architecture et intérieurs',
    description:
      'Une architecture et des intérieurs pensés pièce par pièce, selon la manière dont on vit réellement une maison.',
    homeHeadline: 'Des maisons qui\nportent une vie.',
    homeIntro: 'Le plan commence par votre façon de vivre, pas l’inverse.',
    homeStudioHeadline: 'Une maison à la fois.',
    homeStudioBody:
      'De la première esquisse à la remise des clés, les mêmes mains restent sur le projet. Moins de maisons, plus d’attention à chacune : le détail de la menuiserie, la façon dont la lumière tombe à quatre heures de l’après-midi, ce coin malcommode que tout le monde cherche à cacher.',
    serviceArchitectureTitle: 'Architecture',
    serviceArchitectureBody:
      'Maisons neuves, extensions et ce travail structurel discret qui rend un bâtiment ancien de nouveau habitable.',
    serviceInteriorsTitle: 'Intérieurs',
    serviceInteriorsBody:
      'Plans, menuiseries, matériaux et lumière, résolus ensemble plutôt qu’ajoutés à la fin.',
    serviceDeliveryTitle: 'Chantier',
    serviceDeliveryBody:
      'Documentation, bureaux d’études et visites de chantier, pour que ce qui est dessiné soit ce qui est construit.',
  },
};
