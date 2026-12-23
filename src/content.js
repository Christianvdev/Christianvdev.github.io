// ALL TEXT ON THE SITE LIVES HERE. Edit these values to make the portfolio yours.

const projects = [
  { title: "CodeNest", description: "CodeNest is a lightweight, browser-based HTML, CSS, and JavaScript playground built with React, TypeScript, Vite, and Monaco Editor. Write code in separate files, run it in a sandboxed preview, and inspect basic console output without creating a local project.",tech: ["React", "JS", "Monaco"], image: "/Codenest.png", liveUrl:"https://codenesteditor.netlify.app/", repoUrl:"https://github.com/Christianvdev/CodeNest"},
  { title: "Motocross tracker", description: "A full-stack motorcycle maintenance platform for tracking bike hours, service history, parts, and maintenance records.", tech: ["React", "Django", "JS", "Py"], image: "/Mototracker.png", liveUrl:null, repoUrl:"https://github.com/Christianvdev/MotoApp" },
  { title: "AI Job organizer", description: "A full-stack job tracking platform for organizing applications, job descriptions, requirements, notes, and AI-assisted analysis.", tech: ["React", "Django", "JS", "Py"], image: "/Jobtracker.png", liveUrl:null, repoUrl:"https://github.com/Christianvdev/JobTracker" },
  { title: "Fitness tracker", description: "A full-stack fitness application for tracking workouts, exercises, and personal training progress with secure user accounts.", tech: ["React", "Django", "JS", "Py"], image: "/Fitnesstracker.png", liveUrl:null, repoUrl:"https://github.com/Christianvdev/FitnessApp"},
];

export const content = {
  name: "Christian",
  firstName: "Christian",
  lastName: "Vaz",
  role: "Full-Stack Developer",
  tagline: "Full-stack developer building practical software products, backend systems, and API integrations.",
  email: "Christiantech77@gmail.com",
  // Header links. "Contact" scrolls down to the "Let's Talk" section (id="contact").
  nav: [
    { label: "Contact", href: "#contact" },
  ],
  social: [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/christianvaz77" },
  { name: "GitHub", href: "https://github.com/Christianvdev" },
],

  // "count: false" shows the value as written instead of counting up to it.
  stats: [
    { label: "Programming since", value: 2023, count: false },
    { label: "Featured projects", value: projects.length },
    { label: "Projects deployed", value: 2 },
  ],

  education: [
    { title: "High school", dates: "", school: "MassCA", honor: "" },
    { title: "IT Customer Support Basics", dates: "September 2025", school: "Cisco Networking Academy", honor: "" },
  ],

  hellos: ["Hello", "こんにちは", "Сайн уу", "Bonjour", "你好", "Hallo", "안녕", "Hola", "Ciao", "Привет", "नमस्ते", "مرحبا"],
  stack: ["React", "Django", "REST", "JS", "Postgres"],

  projects,

  roles: [
    { icon: "💻", title: "Full-Stack Developer", text: "Builds end-to-end web applications with React, TypeScript, Django, REST APIs, and relational databases." },
    { icon: "🔌", title: "Software & Network Engineer", text: "Develops backend services and integrations, including Django REST Framework APIs and Flask-based data extraction services." },
    { icon: "🛠️", title: "IT Support & PC Repair", text: "Troubleshoots Windows, hardware, firmware, Wi-Fi, and printers; builds, upgrades, and repairs desktop PCs." },
  ],

  timeline: [
    { year: "Apr–Jul 2025", text: "Springer Capital — Software & Network Engineer Intern (3-month fixed-term internship). Built Django REST Framework serializers and services-schema refactors, plus Flask microservices integrating Notion, HubSpot, and Microsoft data extraction.", checks: [], images: [] },
    { year: "2026", text: "Shipped a motocross tracking application. Ran ads on TikTok and YouTube, which brought in real users.", checks: [], images: [] },
    { year: "2025", text: "Developed a fitness tracking app", checks: ["Keeps track of workouts", "Log sets, reps, and activity"], images: [] },
    { year: "Early 2024", text: "Started my first real game development project! Worked on:", checks: ["Vehicle physics", "Drag and tyre slip", "implementing game design tactics"], images: [] },
    { year: "2023", text: "Began my programming journey and started experimenting with software and game development.", checks: [], images: [] },
  ],

  ctaText: "What brought you here? What are you looking for? I'd love to hear from you over a virtual coffee chat.",
};
