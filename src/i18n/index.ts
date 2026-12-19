/**
 * Two languages: English (default, at /) and Serbian (Latin script, at /sr/).
 * Interface text lives here; project texts live in src/content/projects-sr and
 * src/content/subpages-sr, and fall back to English when a translation is missing.
 */
import { SITE } from '../site';

export const LANGS = ['en', 'sr'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const LANG_NAME: Record<Lang, string> = { en: 'English', sr: 'Srpski' };
export const HTML_LANG: Record<Lang, string> = { en: 'en', sr: 'sr-Latn' };
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', sr: 'sr_RS' };

export function langFromPath(path: string): Lang {
  return path === '/sr' || path.startsWith('/sr/') ? 'sr' : 'en';
}

/** Path without the language prefix: /sr/about/ -> /about/ */
export function stripLang(path: string): string {
  if (path === '/sr' || path === '/sr/') return '/';
  return path.startsWith('/sr/') ? path.slice(3) : path;
}

/** Site path for a language: ('/about/', 'sr') -> /sr/about/ */
export function localize(path: string, lang: Lang): string {
  const clean = stripLang(path);
  if (lang === DEFAULT_LANG) return clean;
  return clean === '/' ? '/sr/' : `/sr${clean}`;
}

const en = {
  role: "Computer Science Student",
  location: 'Belgrade, Serbia',
  availability: "Open to junior software engineering roles",
  openRoles: "Open to junior roles",
  siteTitle: "Vidan Stojić — Android and backend development",
  siteDescription: "Final-year Computer Science student at RAF in Belgrade. Selected work in Android development, backend engineering, parallel algorithms and operating systems.",

  nav: { work: 'Projects', about: 'About', contact: 'Contact', home: 'Home', projects: 'Projects' },
  homeLabel: `${SITE.name}, home`,
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  mainNav: 'Main',
  mobileNav: 'Mobile',
  langSwitch: 'Srpski',
  langSwitchShort: 'SR',
  langSwitchLabel: 'Ova stranica na srpskom',

  layers: {
    mobile: { name: 'Mobile apps', blurb: 'Screen time, games and search' },
    desktop: { name: 'Desktop apps', blurb: 'Diagram editing and time tracking' },
    services: { name: 'Services', blurb: 'Servers, APIs, real-time' },
    data: { name: 'Data', blurb: 'Processing, storage, reports' },
    compilers: { name: 'Compilers', blurb: 'Parsing and interpreting code' },
    kernel: { name: 'Kernel', blurb: 'Inside the operating system' },
  },
  status: {
    complete: 'Completed',
    'in-progress': 'In progress',
    'preparing-release': 'Preparing for Google Play',
  },

  card: { readCase: 'View project', technologies: 'Technologies' },
  bands: { label: 'Projects by layer, from interface down to kernel', inProgress: 'in progress' },

  home: {
    headline: "I build Android apps and backend services.",
    intro: "I’m Vidan Stojić, a final-year Computer Science student at RAF in Belgrade. I developed Focus Flow to help people limit screen time and built RAF Cloud to manage virtual machines. My systems work includes a compiler and extensions to the xv6 kernel.",
    introLabel: 'Introduction',
    cta: "View projects",
    workTitle: "Projects by field",
    workText: "Explore six areas of my work, from Android applications to memory management in xv6.",
    selected: 'Selected projects',
    all: (n: number) => `All ${n} projects`,
    ctaTitle: "Looking for a junior developer?",
    ctaText: "I’m interested in working on Android apps and backend services. Tell me about your team and the problems you’re solving.",
    getInTouch: 'Get in touch',
    moreAbout: 'More about me',
  },

  projects: {
    title: `Projects — ${SITE.name}`,
    description: "Personal and team projects in software development at the School of Computing in Belgrade.",
    count: (n: number) => `${n} projects`,
    heading: "Software projects",
    text: "Each project describes what I built, the decisions behind it and how I tested or refined the implementation.",
    jump: "Browse by field",
  },

  project: {
    allProjects: 'All projects',
    layer: (name: string) => `${name} layer`,
    source: 'Source on GitHub',
    play: 'Google Play',
    demo: 'Live demo',
    pages: (title: string) => `${title} pages`,
    overview: 'Overview',
    facts: { layer: 'Layer', context: 'Context', team: 'Team', status: 'Status' },
    next: 'Next project',
    diagrams: 'Diagrams',
    gallery: 'Gallery',
    enlargeHint: 'Select an image to enlarge it.',
    screens: 'App screens',
    screensText: (n: number) => `${n} screens from the app. Open the gallery and browse with the arrows or by swiping.`,
    openGallery: 'Open gallery',
    enlarge: (alt: string) => `Enlarge: ${alt}`,
    viewer: 'Image viewer',
    prev: 'Previous image',
    nextImage: 'Next image',
    close: 'Close',
    untranslated: '',
  },

  about: {
    title: `About — ${SITE.name}`,
    description: "Computer Science at RAF, programming tutoring, mentoring and software projects.",
    portrait: `Portrait of ${SITE.name}`,
    hi: "Vidan Stojić",
    lead: "Final-year Computer Science student at the School of Computing (RAF), Union University in Belgrade. I develop Android applications and backend services and tutor students in programming.",
    storyTitle: "Education and experience",
    story: [
      "At RAF, a teammate and I built a compiler and a virtual machine for Slang. Implementing function calls made me think about what has to stay in memory after a function returns. In xv6, I tackled a related question at the operating system level by tracking how long processes need a shared page.",
      "For Focus Flow, I worked independently on Android usage tracking, app blocking and alarms. In a larger student team, I contributed to Banka 1, a banking backend where several services depend on agreed API contracts.",
      "Since 2024, I’ve taught C, C++, Java and C# in individual lessons. I help students prepare for exams and trace bugs from the first unexpected value to the line that produced it.",
      "Through Mentor The Young, I worked with an industry mentor on career goals and professional communication. Outside programming, I train in boxing and play table tennis."
    ],
    principlesTitle: "Engineering decisions",
    principles: [
      {
        "title": "Testing rules in isolation",
        "text": "I separated Focus Flow’s usage rules from Android so I could test daily limits and overnight schedules with JUnit."
      },
      {
        "title": "Tracking memory ownership",
        "text": "In xv6, I used reference counts to keep a shared page available until the last process released it."
      },
      {
        "title": "Keeping reports consistent",
        "text": "I gave one service responsibility for writing usage totals. The charts and the app blocker now read the same data."
      },
      {
        "title": "Testing game balance",
        "text": "I simulated 1,000 matches per pair of bots in Draft Duel to measure how the opening bid affected the result."
      }
    ],
    pathTitle: "Experience and education",
    pathText: "Independent projects, university coursework, tutoring and mentorship.",
    timeline: [
      { when: 'Now', kind: 'Mobile development', title: 'Focus Flow and Draft Duel', text: 'Prepared Focus Flow for release and brought Draft Duel to closed testing on Google Play.', now: true },
      { when: 'Sep–Dec 2026', kind: 'Mentorship', title: 'Mentor The Young', text: 'Set career goals with an industry mentor and reviewed progress in regular feedback sessions.' },
      { when: '2024–Present', kind: 'Teaching', title: 'Freelance programming tutor', text: 'Help high school and university students prepare for exams and debug their own programs.' },
      { when: '2022–Present', kind: 'Education', title: 'School of Computing, Union University', text: 'Studied Computer Science through projects in operating systems, compilers and parallel algorithms.' },
    ],
    stackTitle: 'Tech stack and tools',
    stackText: "Languages, frameworks and tools I use in my projects.",
    groups: { Android: 'Android', Backend: 'Backend', Systems: 'Systems', Languages: 'Languages' },
    ctaTitle: 'Want to work together?',
    ctaText: "I welcome questions about engineering roles, project work and programming lessons.",
    contactMe: 'Contact me',
    seeWork: "View projects",
    downloadCv: 'Download CV',
  },

  contact: {
    title: `Contact — ${SITE.name}`,
    description: 'Get in touch about a role, a project or private lessons.',
    heading: "Get in touch",
    lead: "For a job opportunity, send a short description of the role and team. For tutoring, include the course, topic and exam date.",
    name: 'Name',
    email: 'Email',
    topic: 'Topic',
    chooseTopic: 'Choose a topic',
    // Values stay in English so the email subjects are the same in both languages.
    topics: [
      { value: 'Job offer', label: 'Job offer' },
      { value: 'Collaboration', label: 'Collaboration' },
      { value: 'Private lessons', label: 'Private lessons' },
      { value: 'Other', label: 'Other' },
    ],
    message: 'Message',
    send: 'Send message',
    replyNote: 'Replies go to the email you enter above.',
    sentTitle: 'Message sent.',
    sentText: "Thanks for writing. I'll reply to the address you gave.",
    again: 'Send another message',
    copyEmail: 'Copy email',
    openProfile: 'Open profile',
    browseCode: 'Browse code',
    cvTitle: 'PDF, A4',
    cvAction: "Download CV or choose projects",
  },

  footer: { contact: 'Contact', privacy: 'Privacy' },

  cv: {
    heading: 'Download my CV',
    buildHeading: "Choose projects",
    back: 'Back',
    close: 'Close',
    lead: "Download my one-page CV or select the projects most relevant to a role.",
    standard: 'Standard',
    myCv: 'My CV',
    myCvText: "One A4 page covering parallel image processing and classification, RAF Cloud and Focus Flow.",
    downloadPdf: 'Download PDF',
    custom: 'Custom',
    build: "Choose projects",
    buildText: "Search by project, technology or course. The PDF follows your selection order and adds pages as needed.",
    choose: 'Choose projects',
    search: 'Search by name, layer, technology or course',
    allLayers: 'All layers',
    layerGroup: 'Layer',
    techGroup: 'Technology',
    more: (n: number) => `+${n} more`,
    fewer: 'Show fewer',
    empty: 'No project matches. Try another word or clear the filters.',
    none: 'Pick at least one project',
    count: (n: number) => `${n} project${n === 1 ? '' : 's'} · in the order you picked them`,
    usePicks: "Restore standard selection",
    clear: 'Clear',
    building: 'Building PDF',
    done: 'Downloaded',
    failed: 'Reload and try again',
    note: '',
  },

  notFound: {
    title: `Page not found — ${SITE.name}`,
    heading: "This page doesn't exist.",
    text: 'The link may be old or mistyped.',
    back: 'Back to all projects',
  },
};

type Dict = typeof en;

const sr: Dict = {
  role: "Student računarskih nauka",
  location: 'Beograd, Srbija',
  availability: "Otvoren za juniorske pozicije u razvoju softvera",
  openRoles: "Otvoren za juniorske pozicije",
  siteTitle: "Vidan Stojić — Android aplikacije i backend servisi",
  siteDescription: "Student završne godine računarskih nauka na RAF-u u Beogradu. Android aplikacije, backend servisi, paralelni algoritmi i operativni sistemi.",

  nav: { work: 'Projekti', about: 'O meni', contact: 'Kontakt', home: 'Početna', projects: 'Projekti' },
  homeLabel: `${SITE.name}, početna`,
  menuOpen: 'Otvori meni',
  menuClose: 'Zatvori meni',
  mainNav: 'Glavni meni',
  mobileNav: 'Meni',
  langSwitch: 'English',
  langSwitchShort: 'EN',
  langSwitchLabel: 'This page in English',

  layers: {
    mobile: { name: 'Mobilne aplikacije', blurb: 'Vreme pred ekranom, igre i pretraga' },
    desktop: { name: 'Desktop aplikacije', blurb: 'Uređivanje dijagrama i merenje vremena' },
    services: { name: 'Servisi', blurb: 'Serveri, API-ji, rad u realnom vremenu' },
    data: { name: 'Podaci', blurb: 'Obrada, skladištenje, izveštaji' },
    compilers: { name: 'Kompajleri', blurb: 'Parsiranje i izvršavanje koda' },
    kernel: { name: 'Kernel', blurb: 'Unutar operativnog sistema' },
  },
  status: {
    complete: 'Završeno',
    'in-progress': 'U toku',
    'preparing-release': 'Priprema za Google Play',
  },

  card: { readCase: 'Pogledajte projekat', technologies: 'Tehnologije' },
  bands: { label: 'Projekti po slojevima, od interfejsa do kernela', inProgress: 'u toku' },

  home: {
    headline: "Razvijam Android aplikacije i backend servise.",
    intro: "Ja sam Vidan Stojić, student završne godine računarskih nauka na RAF-u u Beogradu. Razvio sam Focus Flow za praćenje vremena pred ekranom i RAF Cloud za upravljanje virtuelnim mašinama. Radio sam i na kompajleru i proširenjima jezgra sistema xv6.",
    introLabel: 'Uvod',
    cta: "Projekti",
    workTitle: "Projekti po oblastima",
    workText: "Šest oblasti kojima sam se bavio, od razvoja mobilnih aplikacija do upravljanja memorijom u sistemu xv6.",
    selected: 'Izdvojeni projekti',
    all: (n: number) => `Svih ${n} projekata`,
    ctaTitle: "Tražite junior programera?",
    ctaText: "Želim da radim na Android aplikacijama i backend servisima. Voleo bih da čujem više o vašem timu i problemima koje rešavate.",
    getInTouch: 'Javite se',
    moreAbout: 'Više o meni',
  },

  projects: {
    title: `Projekti — ${SITE.name}`,
    description: "Samostalni i timski projekti iz oblasti razvoja softvera na Računarskom fakultetu u Beogradu.",
    count: (n: number) => `${n} projekata`,
    heading: "Softverski projekti",
    text: "Za svaki projekat opisao sam šta sam razvio, koje sam odluke doneo i kako sam proverio ili unapredio rešenje.",
    jump: "Izaberite oblast",
  },

  project: {
    allProjects: 'Svi projekti',
    layer: (name: string) => `Sloj: ${name}`,
    source: 'Kod na GitHubu',
    play: 'Google Play',
    demo: 'Demo uživo',
    pages: (title: string) => `${title}: stranice`,
    overview: 'Pregled',
    facts: { layer: 'Sloj', context: 'Kontekst', team: 'Tim', status: 'Status' },
    next: 'Sledeći projekat',
    diagrams: 'Dijagrami',
    gallery: 'Galerija',
    enlargeHint: 'Izaberite sliku da biste je uvećali.',
    screens: 'Izgled aplikacije',
    screensText: (n: number) => `${n} ekrana iz aplikacije. Otvorite galeriju i listajte strelicama ili prevlačenjem.`,
    openGallery: 'Otvori galeriju',
    enlarge: (alt: string) => `Uvećaj: ${alt}`,
    viewer: 'Pregled slika',
    prev: 'Prethodna slika',
    nextImage: 'Sledeća slika',
    close: 'Zatvori',
    untranslated: 'Ova stranica još nije prevedena, pa je prikazana na engleskom.',
  },

  about: {
    title: `O meni — ${SITE.name}`,
    description: "Studije na RAF-u, časovi programiranja, mentorstvo i razvoj softvera.",
    portrait: `Portret: ${SITE.name}`,
    hi: "Vidan Stojić",
    lead: "Student sam završne godine računarskih nauka na Računarskom fakultetu Univerziteta Union u Beogradu. Razvijam Android aplikacije i backend servise i držim individualne časove programiranja.",
    storyTitle: "Obrazovanje i iskustvo",
    story: [
      "Na RAF-u sam sa kolegom razvio kompajler i virtuelnu mašinu za jezik Slang. Dok smo radili na pozivima funkcija, bavili smo se time koji podaci moraju da ostanu u memoriji po završetku funkcije. U sistemu xv6 rešavao sam srodno pitanje na nivou operativnog sistema. Pratio sam koliko dugo je procesima potrebna deljena stranica memorije.",
      "Na aplikaciji Focus Flow samostalno sam razvio praćenje vremena, blokiranje aplikacija i alarme. Na projektu Banka 1 radio sam u većem timu u kom je više servisa zavisilo od dogovorenih API specifikacija.",
      "Od 2024. godine držim individualne časove programiranja iz C-a, C++-a, Jave i C#-a. Sa učenicima i studentima pripremam ispite i pratim tok izvršavanja programa do mesta na kom se prvi put pojavi pogrešna vrednost.",
      "U programu Mentor The Young radio sam sa mentorom iz industrije na profesionalnoj komunikaciji i planiranju karijere. U slobodno vreme treniram boks i igram stoni tenis."
    ],
    principlesTitle: "Tehničke odluke",
    principles: [
      {
        "title": "Testiranje pravila",
        "text": "Pravila za Focus Flow izdvojio sam iz Android koda kako bih pomoću JUnit-a testirao dnevna ograničenja i rasporede koji prelaze ponoć."
      },
      {
        "title": "Upravljanje memorijom",
        "text": "U sistemu xv6 uveo sam brojač referenci kako bi deljena stranica ostala dostupna dok je poslednji proces ne otpusti."
      },
      {
        "title": "Dosledno merenje vremena",
        "text": "Upis podataka o korišćenju aplikacija poverio sam jednom servisu. Grafikoni i servis za blokiranje čitaju iste vrednosti."
      },
      {
        "title": "Provera balansa igre",
        "text": "U igri Draft Duel simulirao sam po 1.000 partija za svaki par botova da bih proverio koliko prvi potez utiče na rezultat."
      }
    ],
    pathTitle: "Iskustvo i obrazovanje",
    pathText: "Samostalni projekti, rad na fakultetu, časovi programiranja i mentorstvo.",
    timeline: [
      { when: 'Sada', kind: 'Razvoj aplikacija', title: 'Focus Flow i Draft Duel', text: 'Pripremio sam Focus Flow za objavu i pokrenuo zatvoreno testiranje igre Draft Duel na Google Play-u.', now: true },
      { when: 'Sep–dec 2026', kind: 'Mentorstvo', title: 'Mentor The Young', text: 'Sa mentorom sam postavio ciljeve za početak karijere i pratio napredak kroz redovne razgovore.' },
      { when: '2024–danas', kind: 'Nastava', title: 'Individualni časovi programiranja', text: 'Pripremam srednjoškolce i studente za ispite i pomažem im da pronađu i isprave greške u kodu.' },
      { when: '2022–danas', kind: 'Obrazovanje', title: 'Računarski fakultet, Univerzitet Union', text: 'Na studijama računarskih nauka radio sam na projektima iz operativnih sistema, programskih prevodilaca i paralelnih algoritama.' },
    ],
    stackTitle: 'Tehnologije i alati',
    stackText: "Jezici, biblioteke i alati koje koristim na projektima.",
    groups: { Android: 'Android', Backend: 'Backend', Systems: 'Sistemi', Languages: 'Jezici' },
    ctaTitle: 'Želite da radimo zajedno?',
    ctaText: "Pišite mi u vezi sa poslom, saradnjom na projektu ili časovima programiranja.",
    contactMe: "Javite se",
    seeWork: "Pogledajte projekte",
    downloadCv: "Preuzmite CV",
  },

  contact: {
    title: `Kontakt — ${SITE.name}`,
    description: 'Javite se u vezi sa poslom, projektom ili privatnim časovima.',
    heading: "Kontakt",
    lead: "Za ponudu za posao pošaljite kratak opis pozicije i tima. Za časove programiranja navedite predmet, oblast i datum ispita.",
    name: 'Ime',
    email: 'Email',
    topic: 'Tema',
    chooseTopic: 'Izaberite temu',
    topics: [
      { value: 'Job offer', label: 'Ponuda za posao' },
      { value: 'Collaboration', label: 'Saradnja' },
      { value: 'Private lessons', label: 'Privatni časovi' },
      { value: 'Other', label: 'Drugo' },
    ],
    message: 'Poruka',
    send: 'Pošalji poruku',
    replyNote: 'Odgovor stiže na email koji upišete iznad.',
    sentTitle: 'Poruka je poslata.',
    sentText: 'Hvala što ste se javili. Odgovoriću na adresu koju ste uneli.',
    again: 'Pošalji još jednu poruku',
    copyEmail: 'Kopiraj email',
    openProfile: 'Otvori profil',
    browseCode: 'Pogledaj kod',
    cvTitle: 'PDF, A4',
    cvAction: "Preuzmite CV ili izaberite projekte",
  },

  footer: { contact: 'Kontakt', privacy: 'Privatnost' },

  cv: {
    heading: "Preuzmite moj CV",
    buildHeading: "Izbor projekata",
    back: 'Nazad',
    close: 'Zatvori',
    lead: "Preuzmite CV na jednoj strani ili izaberite projekte koji su relevantni za poziciju.",
    standard: 'Standardni',
    myCv: 'Moj CV',
    myCvText: "Jedna A4 strana sa obradom i klasifikacijom slika, projektom RAF Cloud i aplikacijom Focus Flow.",
    downloadPdf: 'Preuzmi PDF',
    custom: 'Prilagođeni',
    build: "Izbor projekata",
    buildText: "Pretražite projekte po nazivu, tehnologiji ili predmetu. PDF prati izabrani redosled i po potrebi dodaje stranice.",
    choose: 'Izaberi projekte',
    search: 'Pretraga po nazivu, sloju, tehnologiji ili predmetu',
    allLayers: 'Svi slojevi',
    layerGroup: 'Sloj',
    techGroup: 'Tehnologija',
    more: (n: number) => `Još ${n}`,
    fewer: 'Prikaži manje',
    empty: 'Nijedan projekat ne odgovara. Probajte drugu reč ili poništite filtere.',
    none: 'Izaberite bar jedan projekat',
    count: (n: number) => `${n} ${n === 1 ? 'projekat' : n < 5 ? 'projekta' : 'projekata'} · redom kojim ste ih izabrali`,
    usePicks: "Vrati standardni izbor",
    clear: 'Poništi',
    building: 'Pravim PDF',
    done: 'Preuzeto',
    failed: 'Osvežite stranicu i probajte ponovo',
    note: 'CV je na engleskom.',
  },

  notFound: {
    title: `Stranica nije pronađena — ${SITE.name}`,
    heading: 'Ova stranica ne postoji.',
    text: 'Link je možda star ili pogrešno otkucan.',
    back: 'Nazad na sve projekte',
  },
};

export const UI: Record<Lang, Dict> = { en, sr };
export const t = (lang: Lang) => UI[lang];
