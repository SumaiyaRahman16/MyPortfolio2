// ============================================
// PROJECTS — each project gets its own page at /projects/<slug>
// media.type: "video" | "image" | "placeholder"
// Write the long explanation in `details` (one string per paragraph).
// ============================================
export const projects = [
  {
    slug: "devsnippet-marketplace",
    title: "DevSnippet Marketplace",
    subtitle: "Premium Code Marketplace",
    labels: ["Latest", "Interview Project"],
    media: { type: "placeholder", icon: "Code2" },
    description:
      "A backend-focused project developed as a technical interview task, featuring secure JWT authentication, user management, and Stripe payment integration. Built with Node.js, Express, and MongoDB, and deployed on Render.",
    tags: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "Stripe API", "JWT Auth", "Vite"],
    liveUrl: "https://backend-api-g1ye.onrender.com/",
    codeUrl: "https://github.com/SumaiyaRahman16/backend-api",
    details: [
      "Developed a RESTful API using Node.js and Express, focusing on backend architecture, security, and maintainability.",
      "Implemented JWT-based authentication and Bcrypt password hashing to ensure secure user authentication and protection.",
      "Integrated the Stripe API to handle secure payment processing.",
      "Designed and optimized MongoDB schemas for efficient data persistence.",
      "Built and deployed the complete application on Render within a strict deadline."
    ],
  },
  {
    slug: "echoguard",
    title: "EchoGuard",
    labels: ["Featured"],
    media: { type: "video", src: "resVid/echoGuard.mov" },
    description:
      "Real-time safety alert system built with MERN stack during an international hackathon. Sole participant project that earned a Devpost badge.",
    tags: ["MERN Stack", "Google API", "Real-time", "Hackathon", "Solo Project", "Devpost Badge"],
    details: ["This was my first hackathon and I participated solo in an international competition. My main goal wasn't necessarily to win but to push myself out of my comfort zone and get a glimpse of how an international hackathon works. I presented a project that probably didn't have much chance of winning, but taking part independently, managing everything on my own, and challenging myself to participate was an achievement in itself."],
  },
  {
    slug: "scholarbot",
    title: "ScholarBot",
    labels: [],
    media: { type: "video", src: "resVid/scholarBot.mov" },
    description:
      "AI-powered scholarship-finding bot that helps users discover scholarships based on their profile. Team collaboration project.",
    tags: ["React", "Flask", "REST API", "FastAPI", "Generative AI", "Team Project"],
    details: ["This was my second hackathon.It was a different experience, as I got the opportunity to collaborate with students from universities in other countries. It was a nice experience working with people outside my university, exchanging ideas, and learning how others approach problems. More than anything, it helped me understand the value of teamwork and different perspectives when building something together."],
  },
  {
    slug: "snake-game",
    title: "Snake Game",
    labels: [],
    media: { type: "video", src: "resVid/snakeGame.mov" },
    description: "An academic game development project built using C++ and SDL, focusing on game logic, graphics rendering, and interactive gameplay.",
    tags: ["C++", "SDL", "Game Development"],
    details: [
      "Built a custom Snake Game as part of an academic project using C++ and SDL.",
      "Implemented core game mechanics, including player movement, collision detection, and game progression.",
      "Used SDL for graphics rendering and user input handling to create an interactive 2D gameplay experience."
    ],
  },
  {
    slug: "treasure-hunt",
    title: "Treasure Hunt Game",
    labels: [],
    media: { type: "video", src: "resVid/treasureHunt.mov" },
    description: "An academic game development project. Solo Leveling inspired treasure hunt game with puzzles and immersive storytelling. Java and OOP concepts.",
    tags: ["Java", "OOP", "Game Design"],
    details: [
      "Developed a Treasure Hunt puzzle game as part of an academic project, applying object-oriented programming (OOP) principles to structure the game logic and manage different game components.",
      "Implemented puzzle-solving mechanics and game progression logic to create an interactive gameplay experience."
    ],
  },
  {
    slug: "meatmatrix",
    title: "MeatMatrix",
    labels: [],
    media: { type: "video", src: "resVid/meatMatrix.mov", fallbackSrc: "resVid/meatMatrix.mp4" },
    description:
      "An academic project.Comprehensive meat inventory management system with real-time updates, automated alerts, and detailed reporting capabilities for efficient meat storage management.",
    tags: ["Inventory Management", "HTML, CSS, JS", "MySQL", "Reporting"],
details: [
  "Developed MeatMatrix as an academic project to simplify meat inventory management and streamline stock monitoring.",
  "Implemented real-time inventory tracking to monitor stock availability and keep inventory records updated.",
  "Integrated automated alerts to notify users about important stock-related updates and inventory conditions.",
  "Developed reporting features to help users monitor inventory status and access relevant stock information.",
  "Focused on building a practical inventory management solution that reduces manual tracking and improves inventory visibility."
],  },
  {
    slug: "eduai",
    title: "EduAI – AI-Powered Classroom Management Platform",
    labels: ["Hackathon"],
    media: { type: "video", src: "resVid/EduAi.MOV" },
    description: "EduAI is an AI-powered educational platform inspired by Google Classroom, combining essential classroom management features with a multi-agent AI learning assistant. Built using LangGraph and Gemini 2.5 Flash, it offers RAG-based question answering from class materials, automated quiz generation, personalized learning paths, and calendar assistance.",
    tags: ["Next.js", "Tailwind CSS", "FastAPI", "PostgreSQL", "LangGraph", "PGvector", "JWT Auth", "Framer Motion"],
    // NOTE: the old site used the DevSnippet URL here — replace with EduAI's real demo link.
    liveUrl: "https://backend-api-g1ye.onrender.com/",
    codeUrl: "https://github.com/maruf6890/EduAI.git",
    details: [
      "Developed an AI-powered educational platform with classroom management features, including assignments, quizzes, discussions, announcements, and shared calendars.",
      "Built a multi-agent AI learning assistant using LangGraph and Gemini 2.5 Flash, with separate sub-agents for RAG-based question answering, quiz generation, learning path planning, and calendar assistance.",
      "Implemented hybrid retrieval using PostgreSQL, pgvector, and BM25, combining vector and keyword search with result merging and re-ranking.",
      "Designed modular LangGraph subgraphs to develop and test individual AI features independently before integrating them into a central workflow.",
      "Reached the finalist stage at a project competition hosted by CUET."
    ],
  },
  {
    slug: "smartship",
    title: "SmartShip – Real-Time Logistics Tracking System",
    labels: ["Academic Project"],
    media: { type: "video", src: "resVid/SmartShip.MOV" },
    description: "A full-stack logistics management project designed to streamline shipment tracking and warehouse operations through a secure, role-based architecture. Built using FastAPI and PostgreSQL, the platform supports shipment management, rider assignments, delivery tracking, warehouse workflows, and real-time public parcel tracking.",    
    tags: ["Next.js", "Tailwind CSS", "FastAPI", "PostgreSQL", "JWT Auth"],
    codeUrl: "https://github.com/SumaiyaRahman16/SmartShip.git",
details: [
  "Developed a full-stack logistics management platform as an academic project, focusing on streamlining shipment handling and warehouse operations.",
  "Built RESTful APIs using FastAPI and PostgreSQL to manage application data and core logistics operations.",
  "Implemented JWT-based authentication and role-based access control to secure the platform and manage permissions across different user roles.",
  "Developed shipment management features to handle parcel records, shipment updates, and delivery workflows.",
  "Implemented rider assignment and delivery tracking functionalities to manage parcel deliveries and monitor shipment progress.",
  "Developed warehouse management workflows to support parcel handling and logistics operations.",
  "Integrated real-time public parcel tracking, allowing users to check shipment progress without logging into the platform."
],  },
  {
    slug: "digital-declutter",
    title: "Digital Declutter – AI-Powered File Analytics Platform",
    labels: ["Academic Project"],
    media: { type: "video", src: "resVid/DigitalDeclutter.MOV" },
    description: "A full-stack productivity platform developed to help users analyze and organize cluttered folders through intelligent file analytics. Built using Next.js, Go, and PostgreSQL, it provides file categorization, cleanup history tracking, and interactive storage visualizations to help users better manage their files." ,
       tags: ["Next.js", "Tailwind CSS", "Go", "PostgreSQL", "JWT Auth"],
    codeUrl: "https://github.com/SumaiyaRahman16/digital-declutter.git",
details: [
  "Developed a full-stack file management and productivity platform using Next.js, Go, and PostgreSQL.",
  "Implemented JWT-based authentication to provide secure user access and session management.",
  "Built backend file processing functionalities in Go, focusing on efficient file analysis and handling.",
  "Implemented intelligent file categorization to help users identify and organize files based on their properties.",
  "Developed cleanup history tracking to maintain records of previous file organization and cleanup activities.",
  "Created interactive storage visualizations to help users understand disk usage and identify how their storage is distributed.",
  "Focused on building a practical tool that simplifies file organization and helps users manage cluttered folders more efficiently."
],  },
]

// The "Internship Project" section (portrait phone video)
export const internshipProject = {
  slug: "daktar-ai",
  title: "Daktar AI",
  subtitle: "Healthcare Assistant Platform",
  labels: ["Internship Project"],
  media: { type: "video", src: "resVid/daktarAi.mov", fallbackSrc: "resVid/daktarAi.mp4", portrait: true },
  description: "An AI-powered healthcare assistant developed during my internship at AZAI Labs, providing symptom analysis, health tips, and appointment scheduling. Built using Flutter and Dart, the application focuses on delivering an intuitive and user-friendly experience for digital healthcare consultations." ,
   highlights: [
    { title: "Cross-Platform", text: "Built for both iOS and Android with Flutter framework" },
    { title: "UI Focus", text: "Designed intuitive and accessible healthcare interface" },
  ],
  tags: ["Flutter", "Dart", "UI/UX Design", "Healthcare", "Mobile Development"],
details: [
  "Developed a cross-platform healthcare application using Flutter and Dart during my internship at AZAI Labs.",
  "Worked on building an intuitive and visually engaging user interface to make healthcare consultations more accessible and user-friendly.",
  "Implemented frontend screens and user flows for AI-powered symptom analysis, health tips, and appointment scheduling.",
  "Focused on improving the overall user experience through thoughtful UI design, navigation, and interaction patterns.",
  "Collaborated on developing a mobile application for both Android and iOS platforms."
],}

// All projects that have a details page
export const allProjects = [...projects, internshipProject]
