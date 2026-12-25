import type { Content } from "./types";

export const en: Content = {
  ui: {
    siteTitle: "Asma Bachir Bey",
    metaDescription:
      "Projects and background of Asma Bachir Bey, a computer science student at CY Cergy Paris Université.",
    navLabel: "Main navigation",
    nav: { home: "Home", projects: "Projects", about: "About", contact: "Contact" },
    otherLangName: "Français",
    otherLangLabel: "Lire cette page en français",
    homeTitle:
      "I’m Asma, a computer science student in Cergy. I’m interested in software design, application development and the quality of digital solutions.",
    homeIntro:
      "I like understanding needs, designing features and thinking about how technology can provide concrete answers. I’m currently looking for an internship or a work-study placement (alternance), and I’d like to join a team and contribute to projects with real impact.",
    projectsH: "Projects",
    beyondH: "Beyond the projects",
    viewProject: "View project",
    viewProjectAria: "View project: {name}",
    aboutH: "About",
    aboutLead:
      "I’m currently in the third year of a computer science degree at CY Cergy Paris Université, with a minor in mobile computing, and I’m developing my skills in programming and in designing digital solutions. What interests me most is turning a concrete need into a working solution: understanding expectations, analysing constraints, developing an approach and evaluating the result. I want to deepen my skills in software development and explore software quality and the evaluation of tools that use artificial intelligence.",
    pathH: "Background",
    honorsH: "Honors and programs",
    skillsH: "Skills",
    skillsIntro:
      "Technologies I have studied or used in projects. My level varies from one technology to another.",
    beyond: [
      { title: "With young people", text: "" },
      {
        title: "From one place to another",
        text: "My studies have taken me from Béjaïa to Augustana in the United States, where I spent an exchange semester, and then to Cergy, where I’m now continuing my computer science studies.",
      },
      {
        title: "What intrigues me",
        text: "Accessibility, application design and the place of technology in everyday life.",
      },
    ],
    acjeBefore: "I’m vice-president of ",
    acjeAfter:
      ", where I help coordinate cultural and educational activities.",
    explorationsH: "Readings and small explorations",
    viewCode: "View the code",
    projectH: "The project",
    roleH: "My part",
    limitsH: "Its limits",
    viewCodeGithub: "View the code on GitHub",
    galleryLabel: "Screenshots",
    prevShot: "Previous screenshot",
    nextShot: "Next screenshot",
    contactH: "Contact",
    contactLead:
      "I’m currently looking for an internship or a work-study placement (alternance) in computer science. I’m particularly interested in software development, application development and fields related to the quality and evaluation of digital solutions. Feel free to get in touch to talk about an opportunity or a project.",
    email: "Email",
  },

  projects: [
    {
      slug: "urgences",
      question: "How do you coordinate information during a medical emergency?",
      name: "Medical emergency coordination system",
      tech: "PostgreSQL · PHP · Java · Python · TCP",
      summary:
        "A third-year (L3) project done in a pair: a PostgreSQL database with 13 tables, a PHP web application with three roles (dispatcher, hospital staff, administrator) and a text protocol called PCU, which links a Java server to a Python client to follow an intervention from the call to the hospital.",
      role: "I worked on the Python client, the connection to the database and the administration of the database system, including the SQL script. I also defined the data dictionary and the application’s different roles, designed the PHP web application and helped write the report.",
      limits:
        "This is a university project: the data is fictional and the system is not connected to any real emergency service.",
      images: [
        {
          file: "web_02_regul_dashboard.jpg",
          alt: "Dispatcher dashboard: counters, then a list of emergencies with level, type, location, status and ambulance.",
          caption: "The dispatcher sees every emergency at a glance.",
        },
        {
          file: "web_03_regul_nouvelle_urgence.jpg",
          alt: "Form for creating an emergency: address, level from 1 to 5, type, known patient and description.",
          caption: "Creating an emergency.",
        },
        {
          file: "web_05_hopital_patients.jpg",
          alt: "Hospital staff page: expected patients with their latest vital signs, and available beds by department.",
          caption:
            "The hospital sees the expected patient and their vital signs. The data is fictional.",
        },
      ],
      links: [
        {
          label: "Demo video: the Java server and the Python client (network part)",
          url: "https://drive.google.com/file/d/1VYoEHkUUbv96nXXzObeBfDYrw3HqWEQV/view?usp=sharing",
        },
        {
          label: "Demo video: the database and the PHP application",
          url: "https://drive.google.com/file/d/1ZQftEMJfC8CHrteQE3ByQyZb3ErFA8nL/view?usp=sharing",
        },
      ],
    },
    {
      slug: "glucohealth",
      question: "How can a patient and their doctor follow diabetes together?",
      name: "GlucoHealth",
      tech: "Flutter · Dart · PHP · MySQL",
      summary:
        "A prototype built by a team of three at the University of Béjaïa: measurement tracking, patient-doctor linking and messaging.",
      role: "I worked on navigation, patient-doctor linking and the chat screen, and on the backend.",
      limits: "This is a student prototype, not a medical product. The sensor is simulated.",
      repo: "https://github.com/Asma-bey/gluco_health",
      images: [
        {
          file: "patient_02_home.jpg",
          alt: "Patient home screen: current blood glucose, the day’s trend and access to measurements.",
          caption: "The patient’s home screen.",
        },
        {
          file: "patient_06_messaging.jpg",
          alt: "Fictional conversation between a patient and their doctor in the app.",
          caption: "Messaging. The conversation is fictional.",
        },
        {
          file: "patient_07_glucoassist.jpg",
          alt: "GlucoAssist educational assistant: the patient’s latest reading and frequently asked questions.",
          caption: "The educational assistant.",
        },
        {
          file: "patient_04b_profile.jpg",
          alt: "Patient profile: personal and medical information.",
          caption: "The patient’s profile.",
        },
        {
          file: "patient_04_profile_code_liaison.jpg",
          alt: "Bottom of the patient profile: linking code for a doctor and a security form.",
          caption: "The patient’s linking code.",
        },
        {
          file: "medecin_02_patients_list.png",
          alt: "Doctor’s space: register of their three patients with blood glucose, status and adherence.",
          caption: "The patient list, doctor’s side.",
        },
        {
          file: "medecin_04_link_patient.png",
          alt: "Doctor’s space: window to link a new patient using their code.",
          caption: "Linking a patient, doctor’s side.",
        },
        {
          file: "medecin_05_unlink_patient.png",
          alt: "Doctor’s space: confirmation before unlinking a patient.",
          caption: "Removing the link.",
        },
      ],
    },
    {
      slug: "accessibilite",
      question: "Who is left out when a digital service isn’t accessible?",
      name: "Accessibility and HCI in Algeria",
      tech: "Literature review · ISO 9241-210 · WCAG · RGAA",
      summary:
        "A literature review, with a presentation, on sensory, motor and cognitive barriers, accessibility standards and assistive technologies. It concludes that, despite legal obligations, digital accessibility remains limited in practice in Algeria.",
      note: "I enjoyed seeing how far this subject reaches into real life.",
      repo: "https://github.com/Asma-bey/accessibility-hci-algeria",
    },
    {
      slug: "campus-explorer",
      question: "How do you find your way around a campus?",
      name: "CY Campus Explorer",
      tech: "Java · Android · SQLite · Leaflet",
      summary:
        "An Android app built by a pair: campus map, saved places and route tracking.",
      role: "Design, technical choices and framing of the idea; review and adaptation of the route tracking (Android permissions and integration).",
      repo: "https://github.com/Asma-bey/campus-Explorer",
      links: [
        {
          label: "See the demo: video and Android app",
          url: "https://o-campus-explorer.netlify.app/",
        },
      ],
    },
  ],

  skills: [
    ["Languages", "Java, C, C++, Python, PHP, SQL, Dart"],
    [
      "Application development",
      "Object-oriented programming, algorithms, Android SDK, Java Swing, Flutter",
    ],
    [
      "Databases and data access",
      "PostgreSQL, MySQL, SQLite, JDBC, PDO, REST APIs and JSON, HTML and CSS",
    ],
    ["Networking and systems", "TCP programming"],
    [
      "Tools",
      "Visual Studio Code, NetBeans, Code::Blocks, Android Studio, Figma, Git, GitHub, phpMyAdmin, WAMP",
    ],
  ],

  path: [
    [
      "Today",
      "Third year (L3) of a computer science degree at CY Cergy Paris Université, with a minor in mobile computing.",
    ],
    [
      "March–April 2026",
      "Internship at SARL VERY NET: contributed to the development of an AI IT-support assistant using Flutter and the Groq API (Llama 3.3), letting employees get guided diagnostics and solutions to recurring problems (printing, Wi-Fi, passwords, Outlook).",
    ],
    [
      "Alongside",
      "Vice-president of the Association Culturelle pour la Jeunesse et l’Enfance (ACJE), a cultural association for young people and children.",
    ],
    [
      "Before",
      "Bachelor’s degree in computer science at the University of Béjaïa, then an exchange semester at Augustana University in the United States.",
    ],
  ],

  explorations: [
    {
      name: "Literature review on real-time scheduling",
      text: "Operating systems course taken during my exchange semester in the United States, May 2025. An eight-page survey of the RM, DM, EDF and LLF algorithms, mixed-criticality scheduling and energy-aware scheduling, with a presentation.",
    },
    {
      name: "MiniCompiler-Ternaire",
      text: "A mini-compiler in Java: lexical and syntactic analysis of ternary expressions.",
      repo: "https://github.com/Asma-bey/MiniCompiler-Ternaire",
    },
    {
      name: "CodeAlpha exercises",
      text: "Object tracking with YOLOv8 and a small FAQ chatbot.",
      repo: "https://github.com/Asma-bey/codealpha_tasks",
    },
  ],

  honors: [
    {
      title: "Global UGRAD",
      when: "2024–2025",
      where: "U.S. Department of State program, administered by World Learning",
      text: "An exchange semester at Augustana University in the United States, where I made the Dean’s List. My profile is published among the program’s alumni biographies.",
      url: "https://www.globalugradalumniconnectionsaf2026.org/alumni-biographies/algeria",
      link: "See my profile",
    },
    {
      title: "Tatawwar: first place and ambassador",
      when: "2021",
      where: "HSBC and Potential.com",
      text: "An online and in-person program for students aged 15 to 18, where participants imagine social-innovation solutions and build prototypes. I won first place in the 2021 edition and served as an ambassador for the program.",
      url: "https://0e190a550a8c4c8c4b93-fcd009c875a5577fd4fe2f5b7e3bf4eb.ssl.cf2.rackcdn.com/EINPresswire-538092377-3-youth-winners-announced-during-tatawwar-online-awards-ceremony-taking-home-cash-and-support-2.pdf",
      link: "Read the article announcing the winners",
    },
    {
      title: "Algerian Youth Leadership Program (AYLP)",
      when: "2021",
      where:
        "Funded by the U.S. Department of State, coordinated by the Northern Nevada International Center",
      text: "An exchange program for Algerian and American young people aged 15 to 17, focused on civic education, leadership, respect for diversity and community engagement. I took part in the 2021 edition.",
    },
  ],
};
