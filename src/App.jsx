import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import portraitPhoto from "./assets/yash.jpeg";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Compass,
  Copy,
  Database,
  Download,
  FileText,
  Github,
  GraduationCap,
  Heart,
  Instagram,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Search,
  Send,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";

const linkedInUrl = "https://www.linkedin.com/in/yashwanthvadlakonda/";
const githubUrl = "https://github.com/yashwantvadlakonda";
const emailAddress = "yashwanthvadlakonda@gmail.com";
const footerSocialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yashwanthvadlakonda",
    external: true,
    icon: "linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/yashwantvadlakonda",
    external: true,
    icon: "github",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/Yashwanth54855",
    external: true,
    icon: "x",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/yashwanth_yadav_1208/",
    external: true,
    icon: "instagram",
  },
  {
    label: "Email",
    href: `mailto:${emailAddress}`,
    external: false,
    icon: "mail",
  },
];

const projects = [
  {
    number: "01",
    name: "EduMatch",
    category: "EDUCATION · AI",
    status: "Completed",
    timeline: "May 2026 – Jun 2026",
    associatedWith: "RamanaSoft",
    contributors: "Rám, Adnose, and 4 others",
    problem:
      "Students often need a clearer way to compare college options and understand possible career directions.",
    summary:
      "Built EduMatch, an AI-powered career guidance and college recommendation web application using React, FastAPI, and SQL to help students explore relevant academic and career paths.",
    contribution:
      "I built the web application with React, FastAPI, and SQL to guide students through academic and career options.",
    stack: ["React", "FastAPI", "SQL", "Python", "Generative AI"],
    demoUrl: "https://yashwantvadlakonda.github.io/EduMatch/",
    sourceUrl: "https://github.com/yashwantvadlakonda/EduMatch",
    tags: ["AI-powered guidance", "College discovery", "Career pathways"],
    visual: "edu",
  },
  {
    number: "02",
    name: "Campus Connect",
    category: "COMMUNITY · COLLABORATION",
    status: "Overview",
    problem:
      "It can be difficult to find the right people and events to turn a campus idea into a team effort.",
    contribution:
      "I’m outlining a campus space for discovering events, finding teammates, and collaborating with other students.",
    stack: [],
    tags: ["Campus events", "Team finding", "Collaboration"],
    visual: "campus",
  },
  {
    number: "03",
    name: "Qwen AI Content Generator",
    category: "OPEN SOURCE · GENERATIVE AI",
    status: "Live",
    timeline: "Nov 2026 – Present",
    associatedWith: "Aurora's Technological and Research Institute (ATRI) · B.Tech CSE - AI & ML",
    summary:
      "An open-source AI content generation web app powered by Qwen 2.5 with a Gradio UI deployed on Hugging Face Spaces, allowing users to enter a topic or idea and generate LinkedIn posts, Twitter/X threads, and email newsletters without configuring external API keys. Built after resolving API key and rate-limit challenges during the Qwen × Kramer's Community event in Hyderabad.",
    contribution:
      "Built the Gradio experience and generation flows for three content formats, working through API-key and rate-limit challenges at the Qwen × Kramer's Community event in Hyderabad.",
    stack: ["Python", "Qwen 2.5", "Gradio", "Hugging Face Spaces", "Generative AI", "LLMs"],
    demoUrl: "https://huggingface.co/spaces/yashwanth1208/Qwen-AI-Content-Generator",
    sourceUrl: "https://github.com/yashwantvadlakonda/-Qwen-AI-Content-Generator",
    visual: "qwen",
  },
  {
    number: "04",
    name: "Personal Web Development Portfolio",
    category: "FRONTEND · WEB DEVELOPMENT",
    status: "Completed",
    timeline: "Sep 2025 – Dec 2025",
    summary:
      "Built a responsive personal web development portfolio using HTML5, CSS3, and Bootstrap to showcase academic mini-projects, technical skills, and resume details. Designed clean navigation, a QR code quick-access card, an interactive contact section, and multi-device responsiveness, alongside featured frontend builds including a Flexbox Image Gallery and a CSS Flexbox Indian Flag.",
    contribution:
      "Designed and built the responsive portfolio, navigation, QR quick-access card, contact section, and featured Flexbox projects.",
    stack: ["HTML5", "CSS3", "Bootstrap", "Responsive Web Design", "GitHub"],
    demoUrl: "https://yashwantvadlakonda.github.io/portfolio/",
    sourceUrl: "https://github.com/yashwantvadlakonda/portfolio",
    visual: "portfolio",
  },
  {
    number: "05",
    name: "Tic-Tac-Toe Game (Python Tkinter & Web)",
    category: "PYTHON · GAMES",
    status: "Completed",
    timeline: "Sep 2025 – Dec 2025",
    associatedWith: "Student at Aurora's Technological and Research Institute (ATRI)",
    contributors: "Rám Shankar",
    problem:
      "Classic board games often lack adjustable AI difficulty levels, custom player setups, or accessible browser play alongside desktop versions.",
    summary:
      "Built a Tic-Tac-Toe game in Python using Tkinter with a live browser version hosted on GitHub Pages.",
    contribution:
      "Built single-player mode against a rule-based AI with Easy, Medium, and Hard difficulty levels (random moves, win/block checks, and center/corner priority), two-player mode with custom player names, full-screen/full-viewport layout, three selectable visual themes, active turn indicators, and end-game pop-ups with Play Again & Return to Menu options.",
    stack: ["Python", "Tkinter", "GitHub", "Game Development", "Problem Solving"],
    demoUrl: "https://yashwantvadlakonda.github.io/tic-tac-toe-tkinter/",
    sourceUrl: "https://github.com/yashwantvadlakonda/tic-tac-toe-tkinter",
    tags: ["Rule-based AI", "Tkinter & Web", "Multi-theme UI"],
    visual: "ttt",
  },
];

const skillGroups = [
  { title: "Programming", icon: Code2, skills: ["Python", "C", "C++"] },
  {
    title: "Frontend",
    icon: Layers3,
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Compass,
    skills: ["FastAPI", "Node.js", "Express.js"],
  },
  {
    title: "Data & analytics",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "Supabase", "Power BI", "Tableau"],
  },
  {
    title: "AI & machine learning",
    icon: Sparkles,
    skills: ["ML fundamentals", "Generative AI", "LLM exploration", "RAG fundamentals"],
  },
  {
    title: "Developer tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Render", "Vercel", "Netlify", "Hugging Face Spaces"],
  },
];

const experiences = [
  {
    eyebrow: "PART-TIME · ABHIYANTRIX",
    title: "Campus Delegate — AbhiyantriX",
    meta: "Hyderabad, Telangana, India",
    detail:
      "Representing AbhiyantriX on campus by connecting with students, promoting initiatives, encouraging participation in activities, and contributing to building a stronger student and technology community.",
    icon: Sparkles,
    date: "Nov 2026 – Present",
    documents: [
      { label: "View Proof", href: "./certificates/abyinatri.jpg" },
    ],
  },
  {
    eyebrow: "PART-TIME · UNSTOP",
    title: "Unstop Campus Champion — Unstop",
    meta: "Hyderabad, Telangana, India",
    detail:
      "Serving as an Unstop Campus Champion at Aurora Deemed to be University, representing Unstop on campus, organizing competitions, hackathons, workshops, and campus activities, collaborating with college clubs and student leaders, driving student participation in Unstop opportunities, and working with Team Unstop on campus campaigns.",
    icon: GraduationCap,
    date: "Sep 2026 – Present",
    documents: [
      { label: "Onboarding Letter", href: "./certificates/unstop.png" },
    ],
  },
  {
    eyebrow: "INTERNSHIP · RAMANASOFT",
    title: "Full-Stack Developer Intern — RamanaSoft",
    meta: "Ameerpet, Telangana, India",
    bullets: [
      "Worked on full-stack development tasks using React and Python.",
      "Developed and improved web application features.",
      "Used Git and GitHub for version control and project collaboration.",
      "Gained practical experience in frontend and backend development.",
    ],
    icon: Briefcase,
    date: "May 2026 – Jun 2026",
    documents: [
      { label: "Offer Letter", href: "./certificates/Offer-letter (1)_page-0001.jpg" },
      { label: "Experience / Completion Letter", href: "./certificates/Experience-Letter (1)_page-0001.jpg" },
    ],
  },
  {
    eyebrow: "IDEATHON · HYDERABAD",
    title: "3rd Prize — Shipaton 2026",
    detail: "Earned third prize at the Shipaton Hyderabad Ideathon hosted at DevX.",
    icon: Sparkles,
    date: "2026",
  },
  {
    eyebrow: "COMMUNITY INVOLVEMENT",
    title: "Kramer's Community",
    detail: "Connecting with peers through technical community activities and collaboration.",
    icon: Heart,
  },
  {
    eyebrow: "LEARNING BY PARTICIPATING",
    title: "Workshops, hackathons & campus initiatives",
    detail: "Taking part in technical workshops, hackathons, and collaborative campus activities.",
    icon: Code2,
  },
];

const credentials = [
  {
    title: "Certificate of Participation in Quiz of ChatGPT AI QuizOff",
    issuer: "Unstop",
    date: "November 2026",
    id: "5ff87dbd-4018-4e1a-89c5-1af298647c32",
    url: "https://unstop.com/certificate-preview/5ff87dbd-4018-4e1a-89c5-1af298647c32",
    category: "AI & Technology",
    type: "Participation",
    mark: "U",
    style: "unstop",
  },
  {
    title: "GitHub Basics",
    issuer: "Simplilearn",
    date: "June 2026",
    id: "10297934",
    url: "https://lms.simplilearn.com/courses/8209/GitHub%20Basics/certificate/download-skillup",
    category: "Programming",
    type: "Course completion",
    mark: "GH",
    style: "github",
    featured: true,
  },
  {
    title: "Power BI for Beginners",
    issuer: "Simplilearn",
    date: "November 2026",
    id: "11013681",
    url: "https://lms.simplilearn.com/courses/4211/Power-BI-for-Beginners/certificate/download-skillup",
    category: "Data & Analytics",
    type: "Course completion",
    mark: "S",
    style: "simplilearn",
  },
  {
    title: "Hacktoberfest Hack Day Hyderabad Participant",
    issuer: "Hacktoberfest",
    date: "October 2026",
    id: null,
    url: "https://hacktoberfest.com/my/",
    category: "Community & Events",
    type: "Participation",
    mark: "H",
    style: "hacktoberfest",
  },
  {
    title: "Certificate of Participation in Logo Time Machine of Unstop Quizverse 2026",
    issuer: "Unstop",
    date: "August 2026",
    id: "03a60c10-666e-4e72-8df5-0746cf1a346d",
    url: "https://unstop.com/certificate-preview/03a60c10-666e-4e72-8df5-0746cf1a346d",
    category: "Community & Events",
    type: "Participation",
    mark: "U",
    style: "unstop",
  },
  {
    title: "Prompt Design in Agent Platform",
    issuer: "Google",
    date: "August 2026",
    id: "26715511",
    url: "https://www.skills.google/public_profiles/a445c37a-3cc8-4aac-b49a-338e842f4402/badges/26715511",
    category: "AI & Technology",
    type: "Skill badge",
    mark: "G",
    style: "google",
    featured: true,
  },
  {
    title: "MongoDB Overview: Core Concepts and Architecture",
    issuer: "MongoDB",
    date: "August 2026",
    id: null,
    url: "https://www.credly.com/badges/0e775fb3-7c0f-45df-8362-cfc5be07d774/linked_in_profile",
    category: "AI & Technology",
    type: "Learning badge",
    mark: "M",
    style: "mongodb",
    featured: true,
  },
  {
    title: "Python (Basics) Certificate",
    issuer: "HackerRank",
    date: "June 2026",
    id: "056b3b30990b",
    url: "https://www.hackerrank.com/certificates/056b3b30990b",
    category: "Programming",
    type: "Skills certification",
    mark: "HR",
    style: "hackerrank",
  },
  {
    title: "Certificate of Completion | Master Git Today",
    issuer: "Unstop",
    date: "June 2026",
    id: "980dda88-7c29-425a-893c-6ad038e5a9b6",
    url: "https://unstop.com/certificate-preview/980dda88-7c29-425a-893c-6ad038e5a9b6",
    category: "Programming",
    type: "Course completion",
    mark: "U",
    style: "unstop",
  },
  {
    title: "Dynamic Public Speaking",
    issuer: "University of Washington",
    date: "May 2026",
    id: "XGNAJ07BT011",
    url: "https://www.coursera.org/account/accomplishments/specialization/XGNAJ07BT011",
    category: "Professional Development",
    type: "Specialization completion",
    mark: "UW",
    style: "washington",
  },
];

const credentialCategories = [
  "All",
  "AI & Technology",
  "Programming",
  "Data & Analytics",
  "Community & Events",
  "Professional Development",
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ index, eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span>{index}</span>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
      {children}
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual visual-${type}`} aria-hidden="true">
      {type === "care" && (
        <div className="care-art">
          <div className="care-map-grid" />
          <span className="map-route route-one" />
          <span className="map-route route-two" />
          <span className="map-pin pin-one"><MapPin size={18} /></span>
          <span className="map-pin pin-two"><MapPin size={18} /></span>
          <div className="map-card"><span className="map-card-dot" />Care, closer.</div>
          <div className="map-cross">+</div>
        </div>
      )}
      {type === "edu" && (
        <div className="edu-art">
          <div className="edu-orbit orbit-a" />
          <div className="edu-orbit orbit-b" />
          <div className="edu-orbit orbit-c" />
          <div className="edu-core"><GraduationCap size={31} /></div>
          <span className="edu-node node-a">AI</span>
          <span className="edu-node node-b">01</span>
          <span className="edu-node node-c"><Sparkles size={14} /></span>
        </div>
      )}
      {type === "campus" && (
        <div className="campus-art">
          <div className="campus-window">
            <div className="window-top"><i /><i /><i /></div>
            <div className="campus-title-lines"><span /><span /></div>
            <div className="avatar-row"><b>Y</b><b>A</b><b>K</b><span>+ teammates</span></div>
            <div className="event-strip"><span>BUILD TOGETHER</span><ArrowUpRight size={15} /></div>
          </div>
          <div className="campus-spark">✳</div>
        </div>
      )}
      {type === "qwen" && (
        <div className="qwen-art">
          <div className="qwen-glow" />
          <div className="qwen-orbit orbit-a" />
          <div className="qwen-orbit orbit-b" />
          <div className="qwen-core">Q</div>
          <span className="code-chip chip-a">prompt →</span>
          <span className="code-chip chip-b">model.run()</span>
          <span className="qwen-caption">QWEN 2.5 · GENERATION</span>
        </div>
      )}
      {type === "portfolio" && (
        <div className="portfolio-art">
          <div className="portfolio-browser">
            <div className="portfolio-browser-bar"><i /><i /><i /><span>PERSONAL PORTFOLIO</span></div>
            <div className="portfolio-browser-content">
              <div className="portfolio-nav"><b>YV.</b><span>ABOUT&nbsp;&nbsp; WORK&nbsp;&nbsp; CONTACT</span></div>
              <div className="portfolio-intro"><span>HELLO, I&apos;M YASHWANTH</span><strong>BUILDING FOR THE WEB.</strong><i /><i /></div>
              <div className="portfolio-preview-grid"><span /><span /><span /></div>
            </div>
          </div>
          <div className="portfolio-float"><Code2 size={14} /> FLEXBOX · RESPONSIVE</div>
        </div>
      )}
      {type === "ttt" && (
        <div className="ttt-art">
          <div className="ttt-game-window">
            <div className="ttt-game-bar"><span>TIC-TAC-TOE</span><span>PYTHON · WEB</span></div>
            <div className="ttt-board">
              <span className="ttt-x">×</span><span className="ttt-o">○</span><span />
              <span /><span className="ttt-x">×</span><span />
              <span className="ttt-o">○</span><span /><span className="ttt-x">×</span>
            </div>
            <div className="ttt-game-footer"><span>YOUR TURN</span><span>PLAY AGAIN ↗</span></div>
          </div>
          <div className="ttt-float"><Code2 size={14} /> THREE AI LEVELS</div>
        </div>
      )}
      <span className="visual-index">{type.toUpperCase()}</span>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <Reveal className={`project-card project-${project.visual}`}>
      <ProjectVisual type={project.visual} />
      <div className="project-content">
        <div className="project-heading">
          <div>
            <p className="project-category">{project.category}</p>
            <h3>{project.name}</h3>
            {project.formerName && <span className="former-name">{project.formerName}</span>}
            {project.timeline && <span className="project-timeline">{project.timeline}</span>}
            {project.associatedWith && <span className="project-affiliation">{project.associatedWith}</span>}
            {project.contributors && <span className="project-contributors">Contributors: {project.contributors}</span>}
          </div>
          <div className="project-heading-meta">
            <span className="project-number">{project.number}</span>
            <span className={`project-status ${project.status === "Live" ? "status-live" : project.status === "Completed" ? "status-complete" : project.visual === "qwen" ? "status-exploration" : ""}`}>{project.status}</span>
          </div>
        </div>
        <div className="project-copy">
          <p><span>{project.summary ? "PROJECT SUMMARY" : "THE CHALLENGE"}</span>{project.summary || project.problem}</p>
          <p><span>MY CONTRIBUTION</span>{project.contribution}</p>
        </div>
        <div className="project-tech">
          <span className="project-detail-label">TECH STACK</span>
          <div className="project-tags">
            {project.stack.length > 0
              ? project.stack.map((item) => <span className="stack-tag" key={item}>{item}</span>)
              : <span className="stack-pending">Stack selection in progress</span>}
          </div>
        </div>
        <div className="project-actions">
          {project.demoUrl && <a className="project-action" href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight size={13} /></a>}
          {project.sourceUrl && <a className="project-action" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a>}
          {!project.demoUrl && !project.sourceUrl && <a className="project-action" href="#contact">Discuss this project <ArrowUpRight size={13} /></a>}
        </div>
      </div>
    </Reveal>
  );
}

function CredentialCard({ credential, index }) {
  return (
    <Reveal className={`credential-card ${credential.featured ? "credential-featured" : ""} credential-${credential.style}`} delay={(index % 3) * 0.045}>
      <div className="credential-card-top">
        <div className={`credential-mark mark-${credential.style}`} aria-label={`${credential.issuer} monogram`}>
          {credential.mark}
        </div>
        <div className="credential-tags">
          <span className="credential-type">{credential.type}</span>
          {credential.status && <span className="credential-status">{credential.status}</span>}
        </div>
      </div>
      <p className="credential-issuer">{credential.issuer}</p>
      <h3>{credential.title}</h3>
      <div className="credential-meta">
        <span><span>ISSUED</span>{credential.date}</span>
        {credential.id && <span className="credential-id"><span>CREDENTIAL ID</span><code>{credential.id}</code></span>}
      </div>
      <div className="credential-card-bottom">
        <span className="credential-category">{credential.category}</span>
        <a href={credential.url} target="_blank" rel="noopener noreferrer">
          View credential <ArrowUpRight size={14} />
        </a>
      </div>
    </Reveal>
  );
}

function FooterSocialIcon({ icon }) {
  if (icon === "linkedin") return <Linkedin size={16} aria-hidden="true" />;
  if (icon === "github") return <Github size={16} aria-hidden="true" />;
  if (icon === "instagram") return <Instagram size={16} aria-hidden="true" />;
  if (icon === "mail") return <Mail size={16} aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState("Programming");
  const [activeCredentialCategory, setActiveCredentialCategory] = useState("All");
  const [credentialSearch, setCredentialSearch] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [pointer, setPointer] = useState({ x: 0.7, y: 0.2 });
  const [emailDraftOpened, setEmailDraftOpened] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [emailCopyError, setEmailCopyError] = useState(false);
  const [form, setForm] = useState({ name: "", message: "" });
  const [formError, setFormError] = useState("");

  const roles = ["Software Developer", "AI & ML Enthusiast", "Community Builder"];

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setRoleIndex((current) => (current + 1) % roles.length), 2800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const move = (event) => {
      if (window.matchMedia("(pointer: fine)").matches) {
        setPointer({
          x: event.clientX / window.innerWidth,
          y: event.clientY / window.innerHeight,
        });
      }
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const handleCopyEmail = async () => {
    setEmailCopyError(false);
    try {
      await navigator.clipboard.writeText(emailAddress);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 3000);
    } catch {
      setEmailCopyError(true);
    }
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    setFormError("");
    const senderName = form.name.trim();
    const senderMessage = form.message.trim();
    if (!senderName || !senderMessage) {
      setFormError("Please enter your name and message before sending.");
      return;
    }
    const subject = `Portfolio Inquiry from ${senderName}`;
    const body = `Hi Yashwanth,\n\n${senderMessage}\n\n— ${senderName}`;
    const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setEmailDraftOpened(true);
    window.setTimeout(() => setEmailDraftOpened(false), 4000);
  };

  const navLinks = [
    ["About", "#about"],
    ["Work", "#work"],
    ["Journey", "#journey"],
    ["Contact", "#contact"],
  ];

  const filteredCredentials = credentials.filter((credential) => {
    const matchesCategory = activeCredentialCategory === "All" || credential.category === activeCredentialCategory;
    const searchTerm = credentialSearch.trim().toLocaleLowerCase();
    const matchesSearch = !searchTerm || `${credential.title} ${credential.issuer}`.toLocaleLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="loader" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.35 } }}>
            <div className="loader-mark">Y<span>.</span></div>
            <div className="loader-track"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.55 }} /></div>
            <span className="loader-label">LOADING PORTFOLIO</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="site-shell" style={{ "--pointer-x": `${pointer.x * 100}%`, "--pointer-y": `${pointer.y * 100}%` }}>
        <header className="site-header">
          <a className="wordmark" href="#home" aria-label="Yashwanth Vadlakonda home">YV<span>.</span></a>
          <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
            <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <ArrowUpRight size={14} /></a>
          </nav>
          <button className="mobile-menu" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </header>

        <main>
          <section className="hero section-wrap" id="home">
            <div className="hero-glow" aria-hidden="true" />
            <div className="hero-grid">
              <div className="hero-copy">
                <motion.div className="availability" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
                  <span className="availability-dot" /> OPEN TO INTERNSHIPS &amp; COLLABORATIONS
                </motion.div>
                <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}>
                  Hey, I&apos;m <span>Yashwanth Vadlakonda</span>
                </motion.p>
                <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.95, duration: 0.65 }}>
                  Building ideas into <span className="gradient-text">digital experiences.</span>
                </motion.h1>
                <div className="hero-role" aria-live="polite">
                  <span className="role-line" />
                  <AnimatePresence mode="wait">
                    <motion.span key={roleIndex} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                      {roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                  <span className="role-divider">/</span>
                  <span className="role-static">AI &amp; ML Student</span>
                </div>
                <p className="hero-description">
                  I&apos;m a B.Tech CSE (AI &amp; ML) student in Hyderabad, building practical projects and exploring how AI can solve real problems.
                </p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#work">Explore projects <ArrowDownRight size={17} /></a>
                  <a className="button button-secondary" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
                  <a className="resume-link" href="/yashwanth-vadlakonda-resume.html" download>Download résumé <Download size={14} /></a>
                </div>
                <div className="hero-socials">
                  <SocialLink href={githubUrl} label="GitHub profile"><Github size={16} /> GitHub</SocialLink>
                  <SocialLink href={linkedInUrl} label="LinkedIn profile"><Linkedin size={16} /> LinkedIn</SocialLink>
                  <span className="social-separator" />
                  <span className="hero-location"><MapPin size={14} /> Hyderabad, India</span>
                </div>
              </div>
              <motion.div className="hero-art-wrap" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8, duration: 0.7 }}>
                <div className="hero-art">
                  <div className="portrait-orbit orbit-outer" />
                  <div className="portrait-orbit orbit-inner" />
                  <div className="portrait-surface">
                    <img className="portrait-photo" src={portraitPhoto} alt="Yashwanth Vadlakonda" />
                    <div className="portrait-grain" />
                    <div className="portrait-light" />
                  </div>
                  <div className="floating-chip chip-code"><Code2 size={15} /> BUILD</div>
                  <div className="floating-chip chip-ai"><Sparkles size={15} /> EXPLORE AI</div>
                </div>
              </motion.div>
            </div>
            <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
          </section>

          <section className="about section-wrap section-block" id="about">
            <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span className="muted-heading">Builder by choice.</span></>} />
            <div className="about-grid">
              <Reveal className="about-lead">
                <span className="accent-rule" />
                <p>I&apos;m a B.Tech CSE (AI &amp; ML) student in Hyderabad, learning by building practical projects and exploring how technology can solve real problems.</p>
              </Reveal>
              <Reveal className="about-body" delay={0.08}>
                <p>At Aurora Higher Education and Research Academy, I&apos;m growing my foundations in computer science while exploring full-stack development, AI, and machine learning.</p>
                <p>I learn by turning ideas into practical projects, joining hackathons and technical communities, and collaborating with other developers. I&apos;m open to internships and opportunities to build, contribute, and keep learning.</p>
                <div className="education-card">
                  <div className="education-icon"><GraduationCap size={19} /></div>
                  <div><span>EDUCATION</span><strong>B.Tech — Computer Science &amp; Engineering</strong><small>AI &amp; ML · Aurora Higher Education and Research Academy</small></div>
                  <span className="education-year">2029</span>
                </div>
              </Reveal>
            </div>
          </section>

          <section className="skills section-wrap section-block" id="skills">
            <SectionHeading index="02" eyebrow="TOOLS OF THE TRADE" title={<>Learning, building,<br /><span className="muted-heading">getting better.</span></>} note="A balanced, growing toolkit across programming, product development, data, and AI." />
            <div className="skills-layout">
              <div className="skill-tabs" role="tablist" aria-label="Skill categories">
                {skillGroups.map(({ title, icon: Icon }) => (
                  <button className={`skill-tab ${activeSkill === title ? "active" : ""}`} key={title} onClick={() => setActiveSkill(title)} role="tab" aria-selected={activeSkill === title}>
                    <Icon size={16} /><span>{title}</span><ArrowUpRight size={14} />
                  </button>
                ))}
              </div>
              <div className="skills-display" role="tabpanel">
                <div className="skills-display-top"><span>SKILL SET</span><span>SELECT A CATEGORY <ArrowDownRight size={13} /></span></div>
                {skillGroups.map(({ title, skills }) => title === activeSkill && (
                  <motion.div className="skill-cloud" key={title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
                    {skills.map((skill, index) => <span className="skill-pill" key={skill} style={{ "--skill-index": index }}>{skill}</span>)}
                  </motion.div>
                ))}
                <div className="skills-footnote"><span className="skill-footnote-dot" /> Fundamentals first. Always learning.</div>
              </div>
            </div>
          </section>

          <section className="work section-wrap section-block" id="work">
            <SectionHeading index="03" eyebrow="SELECTED PROJECTS" title={<>Ideas, made<br /><span className="muted-heading">a little more real.</span></>} note="Five project snapshots: the problem, my focus, known technology, and current status." />
            <div className="projects-grid">{projects.map((project) => <ProjectCard project={project} key={project.name} />)}</div>
            <Reveal className="projects-footnote">
              <Github size={15} /><span>More experiments and code on GitHub.</span>
              <a href={githubUrl} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={14} /></a>
            </Reveal>
          </section>

          <section className="journey section-wrap section-block" id="journey">
            <SectionHeading index="04" eyebrow="EXPERIENCE &amp; COMMUNITY" title={<>Learning alongside<br /><span className="muted-heading">other builders.</span></>} note="Internships, campus leadership roles, hackathon awards, and active technical community involvement." />
            <div className="journey-grid">
              <div className="timeline">
                {experiences.map(({ eyebrow, title, meta, detail, bullets, icon: Icon, date, documents }, index) => (
                  <Reveal className="timeline-item" key={title} delay={index * 0.05}>
                    <div className="timeline-marker"><Icon size={16} /></div>
                    <div className="timeline-copy">
                      <span>{eyebrow}</span>
                      <h3>{title}</h3>
                      {meta && <small className="timeline-meta">{meta}</small>}
                      {detail && <p>{detail}</p>}
                      {bullets && (
                        <ul className="timeline-bullets">
                          {bullets.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                      {documents && (
                        <div className="timeline-docs">
                          {documents.map((doc) => (
                            <a
                              className="timeline-doc-link"
                              key={doc.href}
                              href={doc.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <FileText size={13} aria-hidden="true" />
                              <span>{doc.label}</span>
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                    {date && <span className="timeline-date">{date}</span>}
                  </Reveal>
                ))}
              </div>
              <Reveal className="community-card">
                <div className="community-card-top"><span>BEYOND THE CODE</span><span className="community-star">✳</span></div>
                <h3>Good technology is a team sport.</h3>
                <p>I enjoy spaces where students share ideas, learn from one another, and find people to build with—from campus initiatives to technical communities.</p>
                <ul className="community-highlights">
                  <li><strong>Campus initiatives:</strong> Connecting students with hackathons, workshops, and collaborative campaigns.</li>
                  <li><strong>Community collaboration:</strong> Participating in Kramer&apos;s Community and Hyderabad developer meetups.</li>
                  <li><strong>Hackathons &amp; events:</strong> Ideathon building (Shipaton 2026) and open-source sprints like Hacktoberfest Hack Day.</li>
                </ul>
                <div className="community-chips"><span>Student communities</span><span>Campus initiatives</span><span>Hackathons</span><span>Technical workshops</span></div>
                <div className="community-footer"><MessageCircle size={16} /><span>Always up for a good conversation about what you&apos;re building.</span></div>
              </Reveal>
            </div>
          </section>

          <section className="certifications section-wrap section-block" id="certifications">
            <div className="cert-heading">
              <div>
                <p className="eyebrow"><span>05</span> LEARNING &amp; CREDENTIALS</p>
                <h2>Learning Never Stops.</h2>
                <p className="credential-subtitle">Each credential reflects another step in my journey of exploring technology, building practical skills, and learning continuously.</p>
              </div>
              <div className="credential-stat"><strong>10</strong><span>Credentials &amp;<br />Learning Achievements</span></div>
            </div>
            <div className="credential-controls">
              <div className="credential-filters" role="group" aria-label="Filter credentials by category">
                {credentialCategories.map((category) => (
                  <button
                    className={activeCredentialCategory === category ? "active" : ""}
                    key={category}
                    type="button"
                    aria-pressed={activeCredentialCategory === category}
                    onClick={() => setActiveCredentialCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <label className="credential-search">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  placeholder="Search certificates"
                  value={credentialSearch}
                  onChange={(event) => setCredentialSearch(event.target.value)}
                  aria-label="Search certificates by name or organization"
                />
                {credentialSearch && <button type="button" onClick={() => setCredentialSearch("")} aria-label="Clear certificate search"><X size={14} /></button>}
              </label>
            </div>
            <p className="credential-result-count" aria-live="polite">
              Showing {filteredCredentials.length} of 10 credentials
              {activeCredentialCategory !== "All" && ` · ${activeCredentialCategory}`}
            </p>
            {filteredCredentials.length > 0 ? (
              <div className="credential-grid">
                {filteredCredentials.map((credential, index) => (
                  <CredentialCard credential={credential} index={index} key={credential.title} />
                ))}
              </div>
            ) : (
              <div className="credential-empty">No credentials match this search. Try another name or organization.</div>
            )}
            <p className="credential-disclaimer">Credentials include participation and course-completion achievements as well as a skills certification.</p>
          </section>

          <section className="contact section-wrap section-block" id="contact">
            <div className="contact-panel">
              <div className="contact-glow" aria-hidden="true" />
              <div className="contact-copy">
                <p className="eyebrow"><span>06</span> START A CONVERSATION</p>
                <h2>Have an idea?<br /><span className="gradient-text">Let&apos;s build something together.</span></h2>
                <p className="contact-description">Open to internships, collaborations, and conversations with people making useful things.</p>
                <div className="contact-links">
                  <SocialLink href={linkedInUrl} label="Connect on LinkedIn"><Linkedin size={16} /> Connect on LinkedIn</SocialLink>
                  <SocialLink href={githubUrl} label="Explore GitHub"><Github size={16} /> Explore GitHub</SocialLink>
                  <a className="social-link" href="/yashwanth-vadlakonda-resume.html" download><Download size={16} /> Download résumé</a>
                </div>
                <div className="contact-email">
                  <span className="contact-email-label">DIRECT EMAIL</span>
                  <div className="contact-email-row">
                    <a className="contact-email-link" href={`mailto:${emailAddress}`}>
                      <Mail size={15} aria-hidden="true" />
                      <span>{emailAddress}</span>
                    </a>
                    <button
                      className="contact-email-copy"
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                    >
                      {emailCopied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                      <span>{emailCopied ? "Copied" : "Copy email"}</span>
                    </button>
                  </div>
                  {emailCopyError && (
                    <p className="email-copy-hint" role="status">
                      Clipboard unavailable — click the email address to compose directly.
                    </p>
                  )}
                </div>
              </div>
              <form className="contact-form" onSubmit={handleContactSubmit} autoComplete="off">
                <label htmlFor="contact-name">YOUR NAME</label>
                <input id="contact-name" name="name" autoComplete="off" placeholder="How should I address you?" required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
                <label htmlFor="contact-message">YOUR MESSAGE</label>
                <textarea id="contact-message" name="message" autoComplete="off" rows="4" placeholder="Tell me a little about what you have in mind..." required value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
                <button className="button button-primary form-submit" type="submit">
                  Send via Email
                  {emailDraftOpened ? <Check size={16} aria-hidden="true" /> : <Send size={15} aria-hidden="true" />}
                </button>
                <p className={`form-hint ${formError ? "form-error" : ""}`} aria-live="polite">
                  {formError ||
                    (emailDraftOpened
                      ? `Email draft opened—complete sending to ${emailAddress} in your mail app.`
                      : `Opens your email app with a pre-filled draft to ${emailAddress}.`)}
                </p>
              </form>
            </div>
          </section>

          <section className="closing section-wrap">
            <span className="closing-kicker"><span className="availability-dot" /> CURRENTLY EXPLORING WHAT&apos;S NEXT</span>
            <p>Still learning. Still building.<br /><span>Always curious.</span></p>
            <a href="#home" aria-label="Back to top">BACK TO TOP <ArrowUpRight size={14} /></a>
          </section>
        </main>

        <footer className="site-footer section-wrap">
          <a className="wordmark" href="#home">YV<span>.</span></a>
          <p>Designed &amp; built with curiosity<span> · </span>Hyderabad, India</p>
          <nav className="footer-socials" aria-label="Footer social and contact links">
            {footerSocialLinks.map(({ label, href, external, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <FooterSocialIcon icon={icon} />
                <span className="sr-only">{label}</span>
              </a>
            ))}
          </nav>
          <span className="footer-year">© {new Date().getFullYear()} YV</span>
        </footer>
      </div>
    </>
  );
}

export default App;
