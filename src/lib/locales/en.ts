import type { StudioSettings } from '../settings';

export type StepCopy = {
  kicker: string;
  heading: string;
  hint: string;
  label?: string;
  placeholder?: string;
  legend?: string;
};

export type SettingsCopy = Pick<
  StudioSettings,
  | 'tagline'
  | 'description'
  | 'homeHeadline'
  | 'homeIntro'
  | 'homeStudioHeadline'
  | 'homeStudioBody'
  | 'serviceArchitectureTitle'
  | 'serviceArchitectureBody'
  | 'serviceInteriorsTitle'
  | 'serviceInteriorsBody'
  | 'serviceDeliveryTitle'
  | 'serviceDeliveryBody'
>;

export const en = {
  language: 'Language',
  skip: 'Skip to content',

  nav: {
    work: 'Work',
    studio: 'Studio',
    instagram: 'Instagram',
    start: 'Start a project',
    enquire: 'Enquire',
  },

  footer: {
    blurb:
      'Interiors for homes and working spaces, from the layout to the final detail.',
    enquiries: 'Enquiries',
    studio: 'The studio',
    sendBrief: 'Send a project brief',
    credit: 'Architecture, interiors and project delivery',
  },

  home: {
    start: 'Start a project',
    seeWork: 'See the work',
    whatsapp: 'WhatsApp',
    selectedWork: 'Selected work',
    allProjects: 'All projects',
    studioLink: 'More about the studio',
    enquiryA: 'Tell me about',
    enquiryB: 'the project.',
    enquiryBody:
      'A short brief, a few photographs if you have them, and a rough idea of budget.',
    enquiryWhatsapp: 'If email is not your thing, WhatsApp works just as well.',
    orWrite: 'Or write to',
  },

  work: {
    metaTitle: 'Work',
    metaDescription:
      'Selected residential, interior and adaptive reuse projects.',
    title: 'Selected work.',
    lede: (count: number) =>
      `${count} projects so far, photographed as each one finishes.`,
    ledeEmpty: 'New work will appear here as each project finishes.',
    index: 'Work index',
    indexLabel: 'Project index',
    indexBlurb:
      'Each project begins with its site, the people who will use it, and the details that make it last.',
    viewProject: 'View project',
    services: 'Services',
    servicesHeading: 'What we do.',
    servicesLede:
      'From the first plan to the final site visit, the same care carries through each stage of the work.',
    start: 'Start a project',
  },

  project: {
    all: 'All projects',
    location: 'Location',
    year: 'Year',
    discipline: 'Discipline',
    next: 'Next project:',
    cta: 'Start a project like this',
  },

  contact: {
    metaTitle: 'Contact',
    metaDescription: 'Studio contact details and how to start a project.',
    heading: 'Two ways in.',
    ledeWhatsapp:
      'Send a project brief or start a conversation on WhatsApp.',
    ledeEmail: 'Send a project brief or write directly to the studio.',
    sendBrief: 'Send a brief',
    sendBriefBody:
      'Name, location, rough area, budget range and a few sentences. Attach photographs, a floor plan or a survey if you have them. You get a reference number back straight away.',
    openBrief: 'Open the brief',
    whatsapp: 'WhatsApp',
    email: 'Email',
    whatsappBody:
      'Send photographs or a question from your phone when you would rather start with a conversation.',
    emailBody:
      'Send a short message directly to the studio if you prefer to start by email.',
    messageStudio: 'Message the studio',
    emailStudio: 'Email the studio',
    labels: {
      email: 'Email',
      phone: 'Phone',
      instagram: 'Instagram',
      studio: 'Studio',
      hours: 'Hours',
    },
  },

  cookies: {
    title: 'Cookies and visits',
    body:
      'The site stores your language choice, and counts visits without cookies to see which pages are read. Nothing is sold or used for advertising.',
    accept: 'Allow visit counting',
    decline: 'Only what is needed',
    policy: 'Read the privacy policy',
  },

  notFound: {
    metaTitle: 'Page not found',
    metaDescription: 'That page is not here.',
    title: 'This page has moved on.',
    body:
      'The address may be old, or the page may have been renamed. The work and the studio are both a click away.',
    home: 'Back to the start',
    work: 'See the work',
    contact: 'Contact the studio',
  },

  legal: {
    privacyLink: 'Privacy',
    termsLink: 'Terms',
    updated: 'Last updated 6 December 2026',
    privacy: {
      metaTitle: 'Privacy policy',
      metaDescription:
        'What this site collects, why it is kept, and how to have it removed.',
      title: 'Privacy policy.',
      intro:
        'This site collects as little as it can. This page says what is kept, why, and how to have it removed.',
      sections: [
        {
          heading: 'Who is responsible',
          paragraphs: [
            'Wynter Rosegold, an architecture and interiors studio, is responsible for the personal information described here. Write to hello@wynterrosegold.com for anything on this page.',
          ],
        },
        {
          heading: 'What is collected',
          paragraphs: [
            'When you send a project brief: your name, email address, and, if you choose, your phone number, the project location, approximate area, budget range, preferred timeline and the description you write. Files you attach are stored with the brief.',
            'When you browse: the pages requested, the browser type and a shortened IP address, kept by the hosting provider for security and to count visits. The counting is cookieless and does not build a profile of you.',
          ],
        },
        {
          heading: 'Why it is used',
          paragraphs: [
            'To read and answer your enquiry, to prepare a proposal if the project goes ahead, to keep the site working and secure, and to know roughly how many people read it. Nothing is sold, and nothing is used for advertising.',
          ],
        },
        {
          heading: 'The basis for processing',
          paragraphs: [
            'Your enquiry is handled because you asked us to, and because answering it is in the studio’s legitimate interest. Security records rest on the same basis. Nothing else is processed without your agreement.',
          ],
        },
        {
          heading: 'Cookies and browser storage',
          paragraphs: [
            'One cookie, wr_lang, remembers whether you chose English, Spanish or French. Your answer to the cookie notice is kept in this browser’s local storage, not on our server. The studio sign-in cookie, wr_admin, exists only for the studio’s own account. Visits are counted without cookies.',
          ],
        },
        {
          heading: 'Who else sees it',
          paragraphs: [
            'The site runs on Vercel, briefs are stored in a Neon Postgres database, attachments in Vercel Blob, and notification emails are sent through Resend. Each of them acts on the studio’s instructions. If you choose to continue a conversation on WhatsApp, that message is handled under WhatsApp’s own terms.',
          ],
        },
        {
          heading: 'How long it is kept',
          paragraphs: [
            'Enquiries are kept for up to 24 months after the last reply, or for the length of a project and the period required afterwards. Attachments are deleted with the enquiry. Security records are kept for a short period by the hosting provider.',
          ],
        },
        {
          heading: 'Your rights',
          paragraphs: [
            'You can ask for a copy of what is held about you, have it corrected or deleted, restrict or object to its use, or ask for it in a portable format. Write to hello@wynterrosegold.com and you will have an answer within one month. You may also complain to the data protection authority where you live.',
          ],
        },
        {
          heading: 'Security',
          paragraphs: [
            'The site is served over HTTPS. The studio admin is protected by a password and a signed session, and access to the database and file storage is limited to the studio.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: [
            'If this policy changes, the date at the top of the page changes with it.',
          ],
        },
      ],
    },
    terms: {
      metaTitle: 'Terms and conditions',
      metaDescription:
        'The basis on which this site is published and enquiries are received.',
      title: 'Terms and conditions.',
      intro:
        'The rules that apply to reading this site and to sending the studio a project enquiry.',
      sections: [
        {
          heading: 'About these terms',
          paragraphs: [
            'This site is published by Wynter Rosegold. Using it means accepting these terms. If you do not accept them, please do not use the site.',
          ],
        },
        {
          heading: 'Information, not an offer',
          paragraphs: [
            'The projects shown are a portfolio. Nothing here is a quotation, a price, a guarantee of availability or professional advice. Past work does not promise that a similar project can be undertaken.',
          ],
        },
        {
          heading: 'Enquiries and briefs',
          paragraphs: [
            'Sending a brief does not create a contract and does not commit either side. The reference number only confirms that the brief arrived. The studio may decline a project, and will say so. Briefs are treated as confidential; do not send material you have no right to share.',
          ],
        },
        {
          heading: 'Fees and appointments',
          paragraphs: [
            'Scope, fees, stages and timing are agreed in a written proposal and a signed agreement. No figure on this site is a price, and no project begins before that agreement.',
          ],
        },
        {
          heading: 'Intellectual property',
          paragraphs: [
            'The name, text, photographs, drawings and layout of this site belong to the studio or to those who licensed them. You may read the site and share links to it. Reproducing it, or using its images commercially, needs written permission. Photographs of completed homes are published with the client’s agreement.',
          ],
        },
        {
          heading: 'Acceptable use',
          paragraphs: [
            'Do not attempt to reach the studio admin, scrape the site in a way that degrades it, submit unlawful or misleading material, or impersonate someone else.',
          ],
        },
        {
          heading: 'Third-party services',
          paragraphs: [
            'Links to Instagram, WhatsApp and email providers lead to services with their own terms and privacy policies.',
          ],
        },
        {
          heading: 'Liability',
          paragraphs: [
            'The site is provided as it is. It may be unavailable or contain an error, and the studio does not promise that it will always be reachable. To the extent the law allows, the studio is not liable for indirect loss arising from use of the site. Nothing here limits liability for fraud, for death or personal injury, or any right the law does not allow to be limited.',
          ],
        },
        {
          heading: 'Privacy',
          paragraphs: [
            'Personal information is handled as described in the privacy policy.',
          ],
        },
        {
          heading: 'Governing law and changes',
          paragraphs: [
            'These terms follow the law of the studio’s place of establishment, and its courts have jurisdiction, without removing the protection of mandatory rules where you live. If the terms change, the date at the top of the page changes with them.',
          ],
        },
      ],
    },
  },

  brief: {
    metaTitle: 'Start a project',
    metaDescription:
      'Tell Wynter Rosegold about your project, one step at a time.',
    enquiry: 'Project enquiry',
    close: 'Close',
    start: 'Start a project',
    successKicker: 'Your brief is on its way',
    successHeading: 'Thank you. It has arrived.',
    successRef: 'Your reference is',
    successKeep: 'Keep it if you would like to continue the conversation.',
    continueWhatsapp: 'Continue on WhatsApp',
    seeWork: 'See the work',
    back: 'Back',
    next: 'Continue',
    submit: 'Send the brief',
    steps: {
      type: {
        kicker: '01 / Your project',
        heading: 'What would you like to create?',
        hint: 'Choose the closest fit. We can work out the details together.',
        legend: 'Project type',
      },
      place: {
        kicker: '02 / The place',
        heading: 'Where is the project?',
        hint: 'A city or neighborhood is enough for now. This is optional.',
        label: 'Location',
        placeholder: 'City or neighborhood',
      },
      area: {
        kicker: '03 / The space',
        heading: 'About how large is it?',
        hint: 'An estimate is fine. You can also leave this blank.',
        label: 'Approximate area in square feet',
        placeholder: 'e.g. 1200',
      },
      budget: {
        kicker: '04 / Budget',
        heading: 'Do you have a budget range?',
        hint: 'Amounts in USD. Choose one if you know it, or leave this open.',
        legend: 'Budget range',
      },
      timing: {
        kicker: '05 / Timing',
        heading: 'When would you like to begin?',
        hint: 'An approximate timeline is all we need.',
        legend: 'Preferred timeline',
      },
      story: {
        kicker: '06 / Your ideas',
        heading: 'Tell us about the project.',
        hint: 'What exists now, what should change, and what matters most to you?',
        label: 'Your description',
        placeholder: 'A few sentences are enough to get started.',
      },
      files: {
        kicker: '07 / What you have',
        heading: 'Any photos or plans to share?',
        hint: 'Optional. Add drawings, photographs or a survey if you have them.',
        label: 'Choose files',
      },
      name: {
        kicker: '08 / Stay in touch',
        heading: 'What should we call you?',
        hint: 'So we can address you properly when we reply.',
        label: 'Your name',
        placeholder: 'Your name',
      },
      email: {
        kicker: '09 / Stay in touch',
        heading: 'Where should we reply?',
        hint: 'We will use your email only for this enquiry.',
        label: 'Email address',
        placeholder: 'you@example.com',
      },
      phone: {
        kicker: '10 / One last detail',
        heading: 'Would you like to leave a number?',
        hint: 'Phone or WhatsApp is optional. Email is enough to send your brief.',
        label: 'Phone or WhatsApp',
        placeholder: 'Your phone number',
      },
    } satisfies Record<string, StepCopy>,
    fileList: 'Up to 10 files, 50 MB each. JPG, PNG, WebP, HEIC or PDF.',
    noscriptHeading: 'Start a project',
    noscriptBody: 'To send a brief, please email',
    script: {
      projectType: 'Choose a project type to continue.',
      message: 'Please write at least 20 characters about your project.',
      filesCount: 'Choose no more than 10 files.',
      fileSize: 'Each file must be 50 MB or smaller.',
      fileType: 'Choose JPG, PNG, WebP, HEIC or PDF files.',
      name: 'Please enter your name.',
      email: 'Enter a valid email address.',
      check: 'Please check this answer.',
      uploading: 'Uploading {current} of {total}: {name}',
      sending: 'Sending your brief…',
      failure: 'Something went wrong. Please try again.',
      failureEmail: 'Something went wrong. Please email the studio instead.',
    },
  },

  options: {
    projectTypes: {
      'New build': 'New build',
      Renovation: 'Renovation',
      'Interior design': 'Interior design',
      Commercial: 'Commercial',
      Other: 'Other',
    },
    budgets: {
      '$1,000–$2,500': '$1,000–$2,500',
      '$2,500–$5,000': '$2,500–$5,000',
      '$5,000–$10,000': '$5,000–$10,000',
      '$10,000–$15,000': '$10,000–$15,000',
      '$15,000–$20,000': '$15,000–$20,000',
      '$20,000+': '$20,000+',
      'Not sure yet': 'Not sure yet',
    },
    timelines: {
      'As soon as possible': 'As soon as possible',
      'Within 1 week': 'Within 1 week',
      'Within 15 days': 'Within 15 days',
      'Within 1 month': 'Within 1 month',
      'Within 3 months': 'Within 3 months',
      'Within 6 months': 'Within 6 months',
      'Within 1 year': 'Within 1 year',
    },
  },

  api: {
    badRequest: 'That submission could not be read.',
    tooMany:
      'Too many messages from this device. Please try again later, or email the studio.',
    check: 'Please check the form and try again.',
    notConnected: 'The intake is not connected yet.',
    saveFailed: 'Something went wrong saving that. Please email instead.',
  },

  fieldErrors: {
    name: 'Tell us your name',
    email: 'A valid email, so we can reply',
    message: 'A few sentences about the project, please',
    generic: 'Please check this answer.',
  },

  serviceDetails: [
    ['New houses', 'Additions', 'Adaptive reuse'],
    ['Space planning', 'Joinery', 'Materials and light'],
    ['Documentation', 'Consultants', 'Site attendance'],
  ] as string[][],

  settings: {
    tagline: 'Architecture and interiors',
    description:
      'Architecture and interiors designed room by room around how a house is actually lived in.',
    homeHeadline: 'Houses that\nhold a life.',
    homeIntro: 'The plan starts with how you live, not the other way round.',
    homeStudioHeadline: 'One house at a time.',
    homeStudioBody:
      'From the first sketch to the day the keys are handed over, the same pair of hands stays on the project. Fewer houses, more attention to each: the joinery detail, the way the light lands at four in the afternoon, the awkward corner everyone else tries to hide.',
    serviceArchitectureTitle: 'Architecture',
    serviceArchitectureBody:
      'New houses, additions, and the quiet structural work that makes an old building usable again.',
    serviceInteriorsTitle: 'Interiors',
    serviceInteriorsBody:
      'Plans, joinery, materials and light, resolved together rather than applied at the end.',
    serviceDeliveryTitle: 'Delivery',
    serviceDeliveryBody:
      'Documentation, consultants and site attendance, so what was drawn is what gets built.',
  } satisfies SettingsCopy,
};

export type Dictionary = typeof en;
