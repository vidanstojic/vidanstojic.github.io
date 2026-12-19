import { SITE } from '../../site';

export interface CvProject {
  id: string;
  title: string;
  course: string;
  bullets: string[];
}

export const CV_PERSON = {
  name: SITE.name,
  role: 'Computer Science Student',
  contacts: [
    [SITE.email, 'mailto:' + SITE.email],
    ['+381 64 484 4068', 'tel:+381644844068'],
    [SITE.location, ''],
    ['vidanstojic.me', 'https://vidanstojic.me/'],
    ['linkedin.com/' + SITE.linkedinHandle, SITE.linkedin ?? ''],
    ['github.com/vidanstojic', SITE.github],
  ],
  profile: 'Final-year Computer Science student at the School of Computing in Belgrade. I build Android apps and backend services, and have worked on compilers, parallel image processing and operating systems. I am looking for a junior engineering role where I can develop and test software with a team.',
  experience: {
    title: 'Freelance', role: 'Programming Tutor', dates: '2024 – Present',
    bullets: [
      'Tutored high school and university students in C++, Java, C# and C in one-on-one lessons.',
      'Helped students trace logic errors, resolve build failures and debug university projects.',
    ],
  },
  education: {
    title: 'Computer Science Student', role: 'School of Computing (RAF), Union University', dates: '2022 – Present',
    bullets: [
      'Studied algorithms, data structures and operating systems through individual and team projects.',
      'Built a compiler with a teammate and extended the xv6 kernel with named shared memory.',
      'Developed full-stack web applications and Android apps using Kotlin, Angular and Spring Boot.',
    ],
  },
  skills: [
    ['Programming languages', 'Python, Java, C++, Kotlin, C, C#, TypeScript, JavaScript, SQL'],
    ['Frameworks & technologies', 'Spring Boot, Angular, React, Android, Jetpack Compose, HTML, CSS'],
    ['Tools & databases', 'Git, Docker, Linux, Gradle, Maven, PostgreSQL, MySQL'],
  ],
  organisation: {
    title: 'Mentor The Young', role: 'Mentee', dates: '09/2026 – 12/2026',
    bullets: [
      'Selected for a mentoring programme connecting students with industry professionals.',
      'Worked with a mentor on career goals, progress reviews and professional communication.',
    ],
  },
  languages: 'English (full professional proficiency), Serbian (native)',
};

export const CV_PROJECTS: Record<string, CvProject> = {
  "focus-flow": {
    "id": "focus-flow",
    "title": "Focus Flow",
    "course": "Independent Project",
    "bullets": [
      "Built an Android screen-time tracker with a Kotlin rules engine for daily limits, schedules and session caps.",
      "Tested the rules with JUnit, added a smart alarm and used AccessibilityService to block YouTube Shorts and Instagram Reels."
    ]
  },
  "raf-cloud": {
    "id": "raf-cloud",
    "title": "RAF Cloud",
    "course": "Advanced Web Programming",
    "bullets": [
      "Developed an Angular dashboard and a Kotlin REST API for managing simulated virtual machines.",
      "Added role-based access, scheduled operations and real-time updates over WebSockets."
    ]
  },
  "draft-duel": {
    "id": "draft-duel",
    "title": "Draft Duel",
    "course": "Independent Project",
    "bullets": [
      "Built a card auction game with shared Kotlin rules and Compose screens for Android and iOS.",
      "Designed six bidding strategies and evaluated game balance in 1,000 simulated matches per bot pairing."
    ]
  },
  "parallel-image-processing": {
    "id": "parallel-image-processing",
    "title": "Parallel Image Processing",
    "course": "Parallel Algorithms",
    "bullets": [
      "Implemented grayscale conversion, Gaussian blur and brightness adjustment across multiple Python processes with a teammate.",
      "Tracked each task’s status, duration and input and output file sizes in a JSON registry."
    ]
  },
  "histogram-classifier": {
    "id": "histogram-classifier",
    "title": "Color Histogram Classifier",
    "course": "Parallel Algorithms",
    "bullets": [
      "Built class profiles from 3D RGB histograms and classified images using cosine similarity.",
      "Processed images one at a time with lazy iterators and functional operations in Python."
    ]
  },
  "slang": {
    "id": "slang",
    "title": "Slang Compiler and Virtual Machine",
    "course": "Programming Translators",
    "bullets": [
      "Developed a Java compiler and stack-based virtual machine with a teammate using ANTLR for parsing.",
      "Implemented static type checks, bytecode generation and access to variables captured by nested functions."
    ]
  },
  "xv6": {
    "id": "xv6",
    "title": "xv6 Kernel Extensions",
    "course": "Operating Systems",
    "bullets": [
      "Extended xv6 in C with shell history, symbolic links and system calls for named shared memory.",
      "Mapped physical pages into multiple address spaces and used reference counts to release them safely."
    ]
  },
  "banka-1": {
    "id": "banka-1",
    "title": "Banka 1",
    "course": "Team Project at RAF",
    "bullets": [
      "Contributed to a Java 21 and Spring Boot banking platform using PostgreSQL and RabbitMQ.",
      "Worked with a team using Docker Compose, OpenAPI contracts and automated checks in GitHub Actions."
    ]
  },
  "catapp": {
    "id": "catapp",
    "title": "CatApp",
    "course": "Mobile Application Development",
    "bullets": [
      "Built an Android breed catalog with Jetpack Compose, search and full-screen galleries.",
      "Cached API data in Room and stored the user profile locally with DataStore."
    ]
  },
  "classy-craft": {
    "id": "classy-craft",
    "title": "Classy Craft",
    "course": "Software Design",
    "bullets": [
      "Developed a Java diagram editor with a teammate using MVC to separate document state from the canvas.",
      "Implemented reversible edits and independent tools with the Command and State patterns."
    ]
  },
  "productivity-buddy": {
    "id": "productivity-buddy",
    "title": "ProductivityBuddy",
    "course": "University Project",
    "bullets": [
      "Tracked running processes with OSHI and displayed time by category in JavaFX.",
      "Persisted settings and usage totals in JSON and added scheduled CSV exports."
    ]
  },
  "report-generator": {
    "id": "report-generator",
    "title": "Report Generator",
    "course": "Software Components",
    "bullets": [
      "Created a Kotlin reporting API with runtime plugins for PDF, HTML, Markdown and plain text.",
      "Shared calculations and derived columns across formats and exposed them through a command-line tool."
    ]
  },
  "database-project": {
    "id": "database-project",
    "title": "Interplanetary Relocation Database",
    "course": "Databases",
    "bullets": [
      "Designed a relational model for destinations, housing purchases and travel reservations.",
      "Implemented habitability filters and transaction history with Java, JDBC and MySQL."
    ]
  }
};

export const DEFAULT_CV_PROJECTS = ['parallel-image-processing', 'histogram-classifier', 'raf-cloud', 'focus-flow'];

// Group the paired assignments only for the standard selection.
export function cvEntries(projects: CvProject[]): CvProject[] {
  const entries = [...projects];

  if (projects.length === DEFAULT_CV_PROJECTS.length && projects.every((p, i) => p.id === DEFAULT_CV_PROJECTS[i])) {
    entries.splice(0, 2, {
      id: 'parallel-image-processing',
      title: 'Parallel Image Filter & Histogram Classifier',
      course: 'Parallel Algorithms',
      bullets: [
        'Built a Python image processing pipeline with a teammate, distributing grayscale, Gaussian blur and brightness filters across multiple processes.',
        'Matched 3D RGB histograms to class profiles using cosine similarity without explicit loops.',
        'Recorded input and output files, execution times, file sizes and task status in a JSON registry.',
      ],
    });
  }
  return entries;
}
