// All site copy lives here. Edit this file, not the components.

export const site = {
  name: "Abhishek Kumar Singh",
  firstName: "Abhishek",
  restName: "Kumar Singh",
  role: "Embedded Systems & Full-Stack Engineer",
  email: "singhabhishek83910@gmail.com",
  github: "https://github.com/AKS-ux881",
  linkedin: "https://www.linkedin.com/in/abhi-ksingh",
  resume: "/resume.pdf", // file lives at public/resume.pdf; set to "" to hide the button
  timezone: "Asia/Kolkata",
  location: "India",
};

export const greetings = ["Hello", "नमस्ते", "Hola", "Bonjour", "こんにちは", "Ciao", "Olá", "0x48 0x69"];

export const heroLine =
  "I build hardware that talks to the web: firmware, FPGA logic and the interfaces that make the data usable.";

export const marqueeA = [
  "ESP32-S3", "Verilog", "FPGA", "React", "TypeScript", "MQTT", "Embedded C/C++", "Next.js", "Python",
];
export const marqueeB = [
  "Machine learning", "Firmware", "Edge AI", "Signal processing", "Anomaly detection", "Interfaces", "IoT",
];

export const about = {
  eyebrow: "About",
  text: "I'm a third-year B.Tech student in Electronics and Computer Science with a minor in Robotics. I work where silicon meets screen: firmware and Verilog on one side, React and TypeScript interfaces on the other. I also build machine-learning systems: LSTM and VAE models for sensor telemetry, and, during a remote internship at Ilevia in Italy, custom models that learn how a building is used and predict its routines, designed to scale from a single floor to a whole building. I like projects that carry a signal all the way from a sensor to a person who has to make a decision from it.",
  facts: [
    { k: "Studying", v: "B.Tech, Electronics & Computer Science (3rd year)" },
    { k: "Minor", v: "Robotics (multidisciplinary)" },
    { k: "Experience", v: "AI & IoT Product Innovation Intern, Ilevia S.r.l., Italy (remote, Jun–Nov 2026)" },
    { k: "ML work", v: "Sensor-telemetry models (WardOS) and building-scale routine learning (Ilevia)" },
    { k: "Now exploring", v: "ESP32-S3 + FPGA hardware-accelerated signal processing" },
    { k: "Open to", v: "Internships and future roles" },
  ],
};

export type Project = {
  id: string;
  index: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  role: string;
  challenge: string;
  stats: { v: string; l: string }[];
  stack: string[];
  status: string;
  note: string;
  cta: string;
  url?: string;
  urlLabel?: string;
  art: "chip" | "wave";
};

// Teasers only. Algorithms, schemas, security details and internal
// infrastructure are intentionally NOT published here.
export const projects: Project[] = [
  {
    id: "8051",
    index: "01",
    title: "8051 Simulator",
    kind: "Interactive learning tool",
    year: "2026",
    summary:
      "A browser-based 8051 microcontroller simulator that assembles real opcodes and animates where every value travels, so students can watch the CPU think instead of just reading registers.",
    role: "Design and build: assembler, CPU engine, interface and animations. First field-tested in a live class session on 18 Apr 2026.",
    challenge:
      "Real machine-cycle timing, timers and interrupts running live in the browser, with the engine kept independent of the UI so it can be tested and reused.",
    stats: [
      { v: "44", l: "instructions" },
      { v: "36", l: "sample programs" },
      { v: "5", l: "interrupt sources" },
      { v: "0", l: "server calls" },
    ],
    stack: ["React", "TypeScript", "Zustand", "Framer Motion"],
    status: "Private beta",
    note: "Access code and beta agreement required. Email me for a code.",
    cta: "Request access code",
    url: "https://8051-simulator-olive.vercel.app/",
    urlLabel: "Open beta page",
    art: "chip",
  },
  {
    id: "wardos",
    index: "02",
    title: "WardOS",
    kind: "IoT health telemetry",
    year: "2026",
    summary:
      "A wearable armband that streams heart rate, SpO₂ and temperature to a ward dashboard, with a machine-learning layer that cleans the signal before anyone sees it. Silicon to screen, one system.",
    role: "End to end: firmware, MQTT infrastructure, ML pipeline and dashboard.",
    challenge:
      "Making noisy wearable vitals trustworthy enough to display, and proving the cleaning helps by measuring it against the raw sensor.",
    stats: [
      { v: "−36%", l: "heart-rate error vs raw (synthetic test data)" },
      { v: "3", l: "vitals streamed live" },
      { v: "4", l: "layers, built end to end" },
    ],
    stack: ["ESP32", "C++", "MQTT", "Python", "PyTorch", "LSTM", "VAE", "Mahalanobis", "Web dashboard"],
    status: "Working prototype, not a medical device",
    note: "Proprietary. Architecture and results walkthrough on request.",
    cta: "Request a walkthrough",
    art: "wave",
  },
];

export const experience = {
  eyebrow: "Experience",
  company: "Ilevia S.r.l.",
  place: "Remote · Ilevia is based in Bassano del Grappa, Italy",
  role: "AI & IoT Product Innovation Intern",
  dates: "30 Jun 2026 – 30 Nov 2026",
  summary:
    "Research, development and technical evaluation of intelligent IoT and AI-based automation systems for smart office and intelligent building applications.",
  points: [
    "Explored AI-driven automation and edge-AI architectures, with a focus on privacy-first, on-premise designs.",
    "Worked with MQTT-based IoT communication and TCP server integration.",
    "Developed custom machine-learning models that learn how appliances are used and predict routines, designed to scale from a single floor to an entire building.",
    "Developed and integrated backend systems, database communication and REST APIs.",
    "Contributed to device connectivity, system integration and security concepts.",
    "Carried out software testing, debugging and technical evaluation of system components.",
  ],
  quotes: [
    "He approached unfamiliar tools and architectural problems methodically, asked thoughtful questions, and consistently delivered dependable results.",
    "I am confident that Abhishek will be a valuable asset to any engineering team, research group, or graduate program he joins.",
  ],
  quoteBy: "Dario Tolio, CEO & CTO, Ilevia S.r.l.",
  onRequest: "Internship certificate and letter of recommendation available on request.",
};

export const recognition = {
  eyebrow: "Recognition",
  items: [
    { rank: "6th place", event: "CMR THINKFEST 2.0", level: "National ideathon / hardware hackathon · Team leader · 2025–26" },
    { rank: "Top 10", event: "Hardwired, IIIT Gwalior", level: "National ideathon · Team leader · 2025–26" },
    { rank: "Semi-finalist", event: "Aavishkar", level: "State level · 2025–26" },
  ],
};

export const skills = [
  { group: "Firmware & hardware", primary: ["ESP32 / ESP32-S3", "FPGA", "Verilog"], items: ["Arduino UNO", "Raspberry Pi Pico", "8051 / STC", "MAX30102", "MLX90614", "DS18B20", "MPU6050", "PCA9685"] },
  { group: "Languages", primary: ["C / C++", "Python", "TypeScript"], items: ["JavaScript", "SQL"] },
  { group: "Frontend", primary: ["React"], items: ["Next.js", "Tailwind CSS", "Framer Motion"] },
  { group: "Machine learning", primary: ["PyTorch", "Anomaly detection"], items: ["LSTM", "VAE", "Mahalanobis scoring", "Isolation Forest", "Routine prediction", "Edge AI", "OpenCV"] },
  { group: "Backend & data", primary: ["MQTT"], items: ["REST APIs", "TCP servers", "Flask", "Django", "SQL databases"] },
  { group: "Tools & infra", primary: [], items: ["Mosquitto", "ThingSpeak", "GitHub", "Vercel", "Wokwi"] },
];

export const beyond = [
  {
    tag: "Teaching",
    title: "Verilog for 70+ students",
    text: "Organized and hosted a live peer-learning session on digital systems design in Verilog for over 70 engineering students (8 Aug 2026).",
  },
  {
    tag: "Teaching",
    title: "8051 assembly sessions",
    text: "Ran a session on 8051 assembly programming for 2nd-year B.Tech students (18 Apr 2026). It was the first field test of the 8051 Simulator.",
  },
  {
    tag: "Research",
    title: "ESP32-S3 + FPGA",
    text: "Developing a master's project proposal on hardware-accelerated IoT signal processing, pairing an ESP32-S3 with FPGA offload.",
  },
];

export const menu = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
