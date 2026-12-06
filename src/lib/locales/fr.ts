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

  cookies: {
    title: 'Cookies et visites',
    body:
      'Le site retient votre choix de langue et compte les visites sans cookies pour savoir quelles pages sont lues. Rien n’est vendu ni utilisé pour la publicité.',
    accept: 'Autoriser le comptage',
    decline: 'Seulement le nécessaire',
    policy: 'Lire la politique de confidentialité',
  },

  notFound: {
    metaTitle: 'Page introuvable',
    metaDescription: 'Cette page n’est pas ici.',
    title: 'Cette page a changé de place.',
    body:
      'L’adresse est peut-être ancienne, ou la page a été renommée. Les projets et le studio sont à un clic.',
    home: 'Revenir au début',
    work: 'Voir les projets',
    contact: 'Contacter le studio',
  },

  legal: {
    privacyLink: 'Confidentialité',
    termsLink: 'Conditions',
    updated: 'Dernière mise à jour : 6 décembre 2026',
    privacy: {
      metaTitle: 'Politique de confidentialité',
      metaDescription:
        'Ce que ce site collecte, pourquoi il le conserve et comment le faire supprimer.',
      title: 'Politique de confidentialité.',
      intro:
        'Ce site collecte le moins possible. Cette page explique ce qui est conservé, pourquoi, et comment le faire supprimer.',
      sections: [
        {
          heading: 'Qui est responsable',
          paragraphs: [
            'Wynter Rosegold, studio d’architecture et d’intérieurs, est responsable des informations personnelles décrites ici. Écrivez à hello@wynterrosegold.com pour toute question sur cette page.',
          ],
        },
        {
          heading: 'Ce qui est collecté',
          paragraphs: [
            'Lorsque vous envoyez un brief : votre nom, votre adresse email et, si vous le souhaitez, votre numéro de téléphone, le lieu du projet, la surface approximative, la fourchette de budget, le délai souhaité et la description que vous rédigez. Les fichiers joints sont conservés avec le brief.',
            'Lorsque vous naviguez : les pages demandées, le type de navigateur et une adresse IP raccourcie, conservés par l’hébergeur pour la sécurité et pour compter les visites. Ce comptage se fait sans cookies et ne construit aucun profil.',
          ],
        },
        {
          heading: 'À quoi cela sert',
          paragraphs: [
            'À lire et répondre à votre demande, à préparer une proposition si le projet se poursuit, à maintenir le site en état et sécurisé, et à savoir approximativement combien de personnes le lisent. Rien n’est vendu et rien ne sert à la publicité.',
          ],
        },
        {
          heading: 'Base du traitement',
          paragraphs: [
            'Votre demande est traitée parce que vous nous l’avez adressée et parce qu’y répondre relève de l’intérêt légitime du studio. Les journaux de sécurité reposent sur la même base. Rien d’autre n’est traité sans votre accord.',
          ],
        },
        {
          heading: 'Cookies et stockage local',
          paragraphs: [
            'Un cookie, wr_lang, retient si vous avez choisi l’anglais, l’espagnol ou le français. Votre réponse à l’avis relatif aux cookies est conservée dans le stockage local de ce navigateur, pas sur notre serveur. Le cookie de connexion du studio, wr_admin, n’existe que pour le compte du studio. Les visites sont comptées sans cookies.',
          ],
        },
        {
          heading: 'Qui d’autre le voit',
          paragraphs: [
            'Le site fonctionne sur Vercel, les briefs sont stockés dans une base Neon Postgres, les pièces jointes dans Vercel Blob, et les emails d’avertissement sont envoyés via Resend. Chacun agit sur les instructions du studio. Si vous poursuivez la conversation sur WhatsApp, ce message relève des conditions de WhatsApp.',
          ],
        },
        {
          heading: 'Durée de conservation',
          paragraphs: [
            'Les demandes sont conservées jusqu’à 24 mois après la dernière réponse, ou pendant la durée du projet et la période exigée ensuite. Les pièces jointes sont supprimées avec la demande. Les journaux de sécurité sont conservés peu de temps par l’hébergeur.',
          ],
        },
        {
          heading: 'Vos droits',
          paragraphs: [
            'Vous pouvez demander une copie de ce qui est conservé à votre sujet, sa rectification ou son effacement, limiter ou contester son usage, ou en demander la portabilité. Écrivez à hello@wynterrosegold.com : une réponse vous parviendra sous un mois. Vous pouvez aussi saisir l’autorité de protection des données de votre pays.',
          ],
        },
        {
          heading: 'Sécurité',
          paragraphs: [
            'Le site est servi en HTTPS. L’administration du studio est protégée par un mot de passe et une session signée, et l’accès à la base de données et au stockage des fichiers est limité au studio.',
          ],
        },
        {
          heading: 'Modifications',
          paragraphs: [
            'Si cette politique change, la date en tête de page change avec elle.',
          ],
        },
      ],
    },
    terms: {
      metaTitle: 'Conditions générales',
      metaDescription:
        'Les règles de publication de ce site et de réception des demandes.',
      title: 'Conditions générales.',
      intro:
        'Les règles qui s’appliquent à la lecture de ce site et à l’envoi d’une demande de projet au studio.',
      sections: [
        {
          heading: 'À propos de ces conditions',
          paragraphs: [
            'Ce site est publié par Wynter Rosegold. L’utiliser vaut acceptation de ces conditions. Si vous ne les acceptez pas, n’utilisez pas le site.',
          ],
        },
        {
          heading: 'Le site est informatif, non une offre',
          paragraphs: [
            'Les projets présentés constituent un portfolio. Rien ici n’est un devis, un prix, une garantie de disponibilité ni un conseil professionnel. Les projets passés ne garantissent pas qu’un projet similaire puisse être entrepris.',
          ],
        },
        {
          heading: 'Demandes et briefs',
          paragraphs: [
            'Envoyer un brief ne crée pas de contrat et n’engage ni l’une ni l’autre partie. Le numéro de référence confirme seulement la réception. Le studio peut refuser un projet et le dira. Les briefs sont traités comme confidentiels ; n’envoyez pas de documents que vous n’avez pas le droit de partager.',
          ],
        },
        {
          heading: 'Honoraires et missions',
          paragraphs: [
            'Le périmètre, les honoraires, les phases et les délais sont convenus dans une proposition écrite et un contrat signé. Aucun chiffre de ce site n’est un prix et aucun projet ne commence avant cet accord.',
          ],
        },
        {
          heading: 'Propriété intellectuelle',
          paragraphs: [
            'Le nom, les textes, les photographies, les plans et la mise en page de ce site appartiennent au studio ou à ceux qui les ont concédés en licence. Vous pouvez lire le site et partager des liens. Le reproduire ou utiliser ses images à des fins commerciales nécessite une autorisation écrite. Les photographies de maisons terminées sont publiées avec l’accord du client.',
          ],
        },
        {
          heading: 'Usage acceptable',
          paragraphs: [
            'N’essayez pas d’accéder à l’administration du studio, de moissonner le site au point de le dégrader, d’envoyer des contenus illicites ou trompeurs, ni de vous faire passer pour quelqu’un d’autre.',
          ],
        },
        {
          heading: 'Liens externes',
          paragraphs: [
            'Les liens vers Instagram, WhatsApp et les fournisseurs d’email mènent à des services soumis à leurs propres conditions et politiques de confidentialité.',
          ],
        },
        {
          heading: 'Responsabilité',
          paragraphs: [
            'Le site est fourni en l’état. Il peut être indisponible ou comporter une erreur, et le studio ne garantit pas qu’il soit toujours accessible. Dans la mesure permise par la loi, le studio n’est pas responsable des pertes indirectes résultant de l’usage du site. Rien ici ne limite la responsabilité en cas de fraude, de décès ou de dommage corporel, ni aucun droit que la loi ne permet pas de limiter.',
          ],
        },
        {
          heading: 'Confidentialité',
          paragraphs: [
            'Les informations personnelles sont traitées comme décrit dans la politique de confidentialité.',
          ],
        },
        {
          heading: 'Droit applicable et modifications',
          paragraphs: [
            'Ces conditions suivent le droit du lieu d’établissement du studio, dont les tribunaux sont compétents, sans priver le consommateur de la protection des règles impératives de son pays. Si les conditions changent, la date en tête de page change avec elles.',
          ],
        },
      ],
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
    tooMany: 'Trop d’envois depuis cet appareil. Réessayez plus tard ou écrivez au studio.',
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
