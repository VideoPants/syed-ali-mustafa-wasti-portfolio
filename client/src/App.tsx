import { forwardRef, useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence, LayoutGroup, MotionConfig, motion,
  useScroll, useSpring, useMotionValue, useInView
} from "motion/react";
import { animate, stagger } from "animejs";
import Aurora from "./components/Aurora";
import BlurText from "./components/BlurText";
import Magnet from "./components/Magnet";
import Coursework from "./Coursework";
import GitHubWork from "./GitHubWork";
import ContactForm from "./ContactForm";
import { stackData } from "./stackData";
import { MotionPreference, useMotionEnabled } from "./MotionPreference";
import {
  ArrowDown, ArrowUpRight, Check, ChevronDown, Copy, Database,
  Github, Linkedin, Mail, Moon, Sun, Pause, Play, MapPin, Code2, Terminal
} from "lucide-react";

const email = "aliwasti786@gmail.com";
const linkedin = "https://www.linkedin.com/in/syed-ali-mustafa-wasti-34723b283/";
const spring = { type: "spring" as const, stiffness: 260, damping: 28 };
type Filter = "All work" | "Web development" | "Data & ML" | "Systems";

const projects: {
  id: string; title: string; category: Filter; date: string; summary: string;
  stack: string[]; metric: string; label: string; href: string; linkLabel?: string; details: string[];
}[] = [
  {
    id: "setline", title: "Setline · collect, then connect.", category: "Web development",
    date: "Nov 2026", summary: "A bilingual Pokémon TCG collector marketplace demo with master-set checklists, want lists, and multi-vendor shopping in AED.",
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "English / Arabic"],
    metric: "EN / AR", label: "with native RTL layouts",
    href: "https://setline-chi.vercel.app", linkLabel: "Explore live demo",
    details: [
      "Built locale-aware English and Arabic interfaces with next-intl, including right-to-left layouts and collector checklists.",
      "Implemented catalog-linked listings, faceted marketplace search, lowest-offer comparisons, vendor onboarding, and seller order management.",
      "Connected Auth.js, Prisma and PostgreSQL with validated server actions, stock reservation, and Stripe test-mode checkout in AED.",
      "Added Vitest coverage for listing validation and order states, with lint, test, and build checks in GitHub Actions."
    ]
  },
  {
    id: "myrit", title: "A campus, connected.", category: "Web development",
    date: "Nov 2025 — Apr 2026", summary: "myRIT Student Application: a modular student portal for academic tracking, advisor scheduling, and campus life.",
    stack: ["React 19", "Express", "SQLite", "React Native Web"], metric: "50+", label: "modular components",
    href: "https://github.com/Hasan-github04/myRIT-app1",
    details: ["Architected 50+ components using atomic design principles and custom light/dark theming.", "Implemented SIS tracking, a course shopping cart, and advisor scheduling.", "Added an Express API, SQLite schema and seed data, and frontend API access."]
  },
  {
    id: "gpu", title: "Finding signal in markets.", category: "Data & ML",
    date: "Nov — Dec 2025", summary: "GPU, cryptocurrency, and government security analysis across a 6.8-year integrated time-series dataset.",
    stack: ["Python", "Ridge Regression", "Random Forest"], metric: "99.47%", label: "GPU price prediction R²",
    href: "https://github.com/VideoPants/GPU-Crypto-Policy-Analysis",
    details: ["Applied the KDD process to 2,514 daily records and engineered 28 features, including volatility, lagged features, and interaction terms.", "Built Ridge regression and Random Forest models to explore relationships between GPU market indicators, cryptocurrency, and policy data.", "Used K-Means clustering for market-regime analysis and developed stakeholder-specific recommendations."]
  },
  {
    id: "flight", title: "Booking without bottlenecks.", category: "Web development",
    date: "Mar — Apr 2025", summary: "Flight Booking Platform: an end-to-end booking system with secure APIs and third-party flight integration.",
    stack: ["Spring Boot", "React", "MariaDB", "JWT"], metric: "<150ms", label: "REST API response time",
    href: "https://github.com/RIT-D/projects-flightsync",
    details: ["Built a Spring Boot backend, React frontend, and MariaDB data layer.", "Integrated a third-party Flight API handling 1,000+ simultaneous requests.", "Implemented JWT authentication, input validation, and SSL/TLS encryption."]
  },
  {
    id: "eco", title: "Small actions. Visible impact.", category: "Web development",
    date: "Nov — Dec 2025", summary: "EcoTrack: a carbon footprint tracker that makes environmental data easier to understand and act on.",
    stack: ["React 19", "Chart.js", "React Context"], metric: "100+", label: "carbon sources tracked",
    href: "https://github.com/Vyshnav-Ramesh/ecotrack",
    details: ["Led a three-person team on carbon data analysis.", "Six merged authored PRs cover API service/hooks, a migration from Carbon Interface to Climatiq, layout fixes, validation, and preference-based trend filters.", "Built interactive dashboards with custom theming, input validation, and carbon, weather, and energy data hooks."]
  },
  {
    id: "airport", title: "Keeping operations in sync.", category: "Systems",
    date: "Oct — Dec 2024", summary: "Airport Management System: a Java desktop application for flight tracking, scheduling, and delay management.",
    stack: ["Java", "JavaFX", "OOP"], metric: "1,000+", label: "simultaneous flight records",
    href: "https://github.com/VideoPants/airport-management-system",
    details: ["Managed 50+ concurrent flights through a JavaFX interface.", "Implemented real-time scheduling, tracking, and delay management.", "Used object-oriented architecture for scalability across 1,000+ simultaneous records."]
  }
];
const experiences = [
  {
    role: "Business AI Solutions Intern", company: "Albatha Group", date: "Jan — Apr 2026", location: "Dubai",
    summary: "Modernizing enterprise data. Making AI useful.",
    points: [
      "Supported the sunset of a 20-year SAP BW landscape, reviewing 140+ analytical reports, cataloguing dependencies, and validating cross-department usage.",
      "Supported legacy reporting and historical data migration into Snowflake, with Power BI visualization downstream.",
      "Contributed to an AI-powered Teams BI bot converting natural-language questions into SQL, enforcing RBAC, and generating charts over SQLite and Snowflake with a local Ollama LLM.",
      "Helped build a SaaS governance dashboard with FastAPI, SQLAlchemy, Celery, and React across SAP Datasphere and Snowflake.",
      "Collaborated with architects and stakeholders on JWT, encrypted credentials, role-based access, and service reliability."
    ]
  },
  {
    role: "System Administration Specialist", company: "RIT Dubai", date: "Jan — Apr 2025", location: "Dubai",
    summary: "Reliable infrastructure across Windows and Linux.",
    points: [
      "Designed and optimized Windows Server 2022 infrastructure, reducing downtime by 40%.",
      "Integrated Windows/Linux client access for multi-user operations.",
      "Automated tasks to increase operational efficiency by 25%, with authentication and data-protection best practices."
    ]
  },
  {
    role: "Personnel Management Volunteer", company: "Jashn-e-Urdu", date: "Dec 2020 — Dec 2026", location: "Dubai",
    summary: "Leading people, coordinating complex events.",
    points: [
      "Coordinated 10+ cultural events with 100+ participants each.",
      "Managed VIP scheduling and led a 20+ member volunteer team.",
      "Improved event coordination efficiency by 30%."
    ]
  }
];

function BrandLogo({ theme }: { theme: string }) {
  return <>
    <img className="brand-logo" src={`./brand/logo-mark-${theme}.svg`}
      width="512" height="512" alt="" data-testid="brand-logo"/>
    <span className="brand-name">Syed Ali Mustafa Wasti</span>
  </>;
}
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const enabled = useMotionEnabled();
  return <motion.div className={className} initial={enabled ? { opacity: 0.25, filter: "blur(3px)" } : false}
    whileInView={{ opacity: 1, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: enabled ? 0.6 : 0 }}>{children}</motion.div>;
}
function ExtLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}
function CursorHalo({ enabled }: { enabled: boolean }) {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 380, damping: 32 });
  const smoothY = useSpring(y, { stiffness: 380, damping: 32 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!enabled || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setVisible(false);
      return;
    }
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 21); y.set(e.clientY - 21);
      setVisible(true);
      setActive(!!(e.target as Element)?.closest("button,a"));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);
  return <motion.div aria-hidden="true" className="cursor-halo" data-testid="cursor-halo"
    style={{ x: smoothX, y: smoothY }}
    animate={{ opacity: enabled && visible ? 1 : 0, scale: active ? 1.65 : 1 }}
    transition={{ type: "spring", stiffness: 300, damping: 25 }}><span/></motion.div>;
}
function CountUp({ value, animated }: { value: string; animated: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.6 });
  const started = useRef(false);
  useEffect(() => {
    if (!ref.current) return;
    if (!animated) { ref.current.textContent = value; return; }
    if (!visible || started.current) return;
    started.current = true;
    const numeric = parseFloat(value.replace(/[^0-9.]/g, ""));
    const state = { value: 0 };
    const animation = animate(state, {
      value: numeric, duration: 1250, ease: "outExpo",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = value.replace(/[0-9.]+/, Math.round(state.value).toString());
      },
      onComplete: () => { if (ref.current) ref.current.textContent = value; }
    });
    return () => {
      animation.cancel();
      if (ref.current) ref.current.textContent = value;
    };
  }, [animated, visible, value]);
  return <strong ref={ref} aria-label={value} data-final={value}>{value}</strong>;
}
function Profile({ animated }: { animated: boolean }) {
  const [tab, setTab] = useState("profile.json");
  const codeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    codeRef.current?.scrollTo({ top: 0, left: 0 });
  }, [tab]);
  useEffect(() => {
    if (!animated || !codeRef.current) return;
    const animation = animate(codeRef.current.querySelectorAll(".code-row"), {
      opacity: [0.2, 1], filter: ["blur(2px)", "blur(0px)"],
      delay: stagger(65), duration: 550, ease: "outQuad"
    });
    return () => {
      animation.cancel();
      codeRef.current?.querySelectorAll<HTMLElement>(".code-row").forEach(row => {
        row.style.opacity = "1"; row.style.filter = "none";
      });
    };
  }, [tab, animated]);
  const data = tab === "profile.json" ? [
    ["name", '"Syed Ali Mustafa Wasti"'], ["based_in", '"Dubai, UAE"'],
    ["focus", '["Backend", "Data", "AI"]'], ["education", '"BSc CIT · RIT Dubai"'],
    ["status", '"Seeking an internship"']
  ] : Object.entries(stackData).map(([key, values]) => [key, JSON.stringify(values).replace(/",/g, '", ')]);
  return <motion.aside className="profile-window" aria-label="Developer profile terminal"
    data-testid="profile-terminal" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
    transition={animated ? { ...spring, delay: 0.2 } : { duration: 0 }}>
    <div className="window-chrome"><span className="window-controls" aria-hidden="true"><i/><i/><i/></span><span>ali@dubai:~</span><Terminal size={14}/></div>
    <div className="terminal-tabs" role="tablist" aria-label="Profile code files">
      {["profile.json", "stack.json"].map(t => <button role="tab" aria-selected={tab === t} key={t}
        id={`terminal-${t}`} aria-controls="terminal-panel" tabIndex={tab === t ? 0 : -1}
        onKeyDown={event => {
          if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
            event.preventDefault();
            const next = event.key === "Home" ? "profile.json" : event.key === "End" ? "stack.json" : tab === "profile.json" ? "stack.json" : "profile.json";
            setTab(next);
            document.getElementById(`terminal-${next}`)?.focus();
          }
        }}
        onClick={() => setTab(t)} className={tab === t ? "selected" : ""} data-testid={`tab-${t}`}>
        <span className="file-icon">{"{}"}</span>{t}
        {tab === t && <motion.span layoutId="terminal-tab" className="tab-line" transition={spring}/>}
      </button>)}
    </div>
    <div className="terminal-file-info"><span>{tab === "stack.json" ? "Technology stack" : "Developer profile"}</span><span>{data.length} fields · scroll to explore</span></div>
    <div ref={codeRef} className="code-area" id="terminal-panel" role="tabpanel" tabIndex={0} aria-labelledby={`terminal-${tab}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
          <div className="code-row"><span className="line-number">1</span><code>{"{"}</code></div>
          {data.map(([key, value], i) => <div className="code-row" key={key}><span className="line-number">{i+2}</span>
            <code>  <span className="code-key">"{key}"</span>: <span className="code-value">{value}</span>{i < data.length-1 ? "," : ""}</code>
          </div>)}
          <div className="code-row"><span className="line-number">{data.length + 2}</span><code>{"}"}</code></div>
        </motion.div>
      </AnimatePresence>
    </div>
    <div className="terminal-output"><span className="prompt">❯</span><span>building things that work<span className={animated ? "caret blinking" : "caret"}/></span></div>
    <div className="terminal-status"><span><i className="status-dot"/> open to opportunities</span><span>UTF-8 · JSON</span></div>
  </motion.aside>;
}
function ProjectVisual({ id }: { id: string }) {
  const enabled = useMotionEnabled();
  if (id === "setline") return <div className="visual setline-visual">
    <div className="setline-preview-heading"><strong>setline</strong><span>EN / <span lang="ar" dir="rtl">عربي</span></span></div>
    <div className="setline-preview-copy"><span className="visual-caption">COLLECTOR MARKETPLACE</span><strong>Track your collection.<br/>Find your next card.</strong></div>
    <div className="setline-preview-features"><span><Check size={14}/> Master sets</span><span>Compare sellers</span><span>AED</span></div>
  </div>;
  if (id === "myrit") return <div className="visual portal">
    <div className="portal-rail"><strong>myRIT</strong><span>Overview</span><span>Academics</span><span>Campus life</span></div>
    <div className="portal-main"><div className="mini-heading"><span>Your campus, in one place.</span><span className="mini-avatar">AW</span></div>
      <div className="portal-tiles"><div><span>ACADEMICS</span><strong>Course tracking</strong><div className="mini-bars"><i/><i/><i/></div></div><div><span>STUDENT SERVICES</span><strong>Advisor scheduling</strong><div className="calendar"><i/><i/><i/><i/><i/><i/><i/></div></div></div>
      <div className="portal-bottom"><span>Assignments</span><span>Events & community ↗</span></div>
    </div>
  </div>;
  if (id === "gpu") return <div className="visual analysis">
    <div className="analysis-header"><span>MODEL OUTCOMES</span><Database size={18}/></div>
    <strong>99.47<span>% R²</span></strong>
    <div className="data-bars" aria-hidden="true">{[30,48,40,60,51,78,69,85,76,94,87,100].map((h,i)=><motion.i key={i} initial={enabled?{ scaleY: 0.2 }:false} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ delay: enabled?i*0.035:0, duration: enabled?0.7:0 }} style={{height:`${h}%`}}/>)}</div>
    <span className="chart-note">Market feature signals</span>
    <div className="analysis-footer"><span>2,514 daily records</span><span>28 features</span></div>
  </div>;
  if (id === "flight") return <div className="visual architecture">
    <span className="visual-caption">REQUEST / RESPONSE</span>
    <div className="system-flow"><span>React</span><b>→</b><span>Spring Boot</span><b>→</b><span>MariaDB</span></div>
    <div className="flow-bottom"><span><Check size={14}/> JWT authenticated</span><span>&lt;150ms APIs</span></div>
  </div>;
  if (id === "eco") return <div className="visual ecology">
    <span className="visual-caption">CARBON FOOTPRINT TRACKING</span>
    <div className="eco-body"><div className="eco-ring"><span>100+<small>sources</small></span></div><div><strong>Understand.<br/>Measure.<br/>Reduce.</strong><span>Carbon Interface + Weather APIs</span></div></div>
  </div>;
  return <div className="visual airport"><span className="visual-caption">FLIGHT OPERATIONS</span>
    <div className="flight-board"><div><span>MODULE</span><span>FUNCTION</span></div><div><strong>TRACK</strong><span>Real-time flight monitoring</span></div><div><strong>PLAN</strong><span>Scheduling & delay management</span></div><div><strong>SCALE</strong><span>1,000+ simultaneous records</span></div></div>
  </div>;
}
const ProjectCard = forwardRef<HTMLElement, { project: typeof projects[number] }>(function ProjectCard({ project }, ref) {
  const [open, setOpen] = useState(false);
  const enabled = useMotionEnabled();
  return <motion.article ref={ref} layout={enabled} className={`project-card project-${project.id}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
    exit={{ opacity: 0 }} transition={enabled?spring:{duration:0}} data-testid={`project-${project.id}`}>
    <div className="visual-label"><span>{project.category}</span><span>System / feature overview</span></div>
    <ProjectVisual id={project.id}/>
    <div className="project-content">
      <div className="project-meta"><span>{project.date}</span><span>{String(projects.indexOf(project)+1).padStart(2,"0")}</span></div>
      <h3>{project.title}</h3><p>{project.summary}</p>
      <div className="tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
      <div className="project-bottom"><span><strong>{project.metric}</strong> {project.label}</span>
        <button onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls={`details-${project.id}`} data-testid={`details-${project.id}`}>Details <motion.span animate={{rotate:open?180:0}}><ChevronDown size={16}/></motion.span></button>
      </div>
      <AnimatePresence initial={false}>{open && <motion.div id={`details-${project.id}`} initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="project-details">
        <ul>{project.details.map(p=><li key={p}>{p}</li>)}</ul>
        <ExtLink href={project.href} className="text-link">{!project.linkLabel && <Github size={16}/>} {project.linkLabel || "View repository"} <ArrowUpRight size={16}/></ExtLink>
      </motion.div>}</AnimatePresence>
    </div>
  </motion.article>;
});
function App() {
  const [theme,setTheme] = useState(()=>window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  const [motionMode,setMotionMode] = useState<"on"|"off">("on");
  const [filter,setFilter] = useState<Filter>("All work");
  const [activeExperience,setActiveExperience] = useState<number|null>(0);
  const [copyStatus,setCopyStatus] = useState("");
  const [terminalHovered,setTerminalHovered] = useState(false);
  const [terminalFocused,setTerminalFocused] = useState(false);
  const {scrollYProgress} = useScroll();
  const progress = useSpring(scrollYProgress,{stiffness:100,damping:30});
  const animated = motionMode === "on";
  const terminalFloating = animated && !terminalHovered && !terminalFocused;
  const [finePointer, setFinePointer] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(query.matches);
    sync(); query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  useEffect(()=>{
    document.documentElement.dataset.theme=theme;
    document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.setAttribute("href",`./brand/logo-mark-${theme}.svg`);
  },[theme]);
  useEffect(()=>{
    document.documentElement.dataset.motion = animated ? "on" : "off";
    document.documentElement.dataset.motionSource = "portfolio-control";
  },[animated,motionMode]);
  const scrollTo = (id:string)=>document.getElementById(id)?.scrollIntoView({behavior:animated?"smooth":"instant",block:"start"});
  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopyStatus("Email copied"); }
    catch { setCopyStatus(`Copy manually: ${email}`); }
  }
  const filters:Filter[]=["All work","Web development","Data & ML","Systems"];
  return <MotionPreference.Provider value={animated}><MotionConfig reducedMotion="never" transition={animated?spring:{duration:0}}>
    <CursorHalo enabled={animated && finePointer}/>
    <a className="skip-link" href="#main">Skip to content</a>
    <motion.div className="scroll-progress" style={{scaleX:animated?progress:scrollYProgress}} aria-hidden="true"/>
    <header className="site-header">
      <button className="brand" onClick={()=>scrollTo("top")} aria-label="Syed Ali Mustafa Wasti, back to top"><BrandLogo theme={theme}/></button>
      <nav aria-label="Main navigation">{[["Selected work","work"],["GitHub","github-work"],["Experience","experience"],["About","about"],["Coursework","coursework"]].map(([label,id])=><button key={id} onClick={()=>scrollTo(id)}>{label}</button>)}</nav>
      <div className="header-actions"><button className="icon-button motion-control" onClick={()=>setMotionMode(animated?"off":"on")}
        aria-label={animated?"Pause animations":"Enable animations"} aria-pressed={animated} data-testid="motion-toggle"
        title={animated?"Motion on: click to pause":"Motion off: click to enable, including when your device prefers reduced motion"}>
        {animated?<Pause size={16}/>:<Play size={16}/>}<span>Motion {animated?"on":"off"}</span>
      </button>
        <button className="icon-button" onClick={()=>setTheme(theme==="light"?"dark":"light")} aria-label={`Switch to ${theme==="light"?"dark":"light"} mode`} data-testid="theme-toggle">{theme==="light"?<Moon size={18}/>:<Sun size={18}/>}</button>
        <button className="header-contact" onClick={()=>scrollTo("contact")}>Let's talk <ArrowUpRight size={16}/></button>
      </div>
    </header>
    <main id="main">
      <div className="hero-stage">
      <div className="hero-atmosphere" aria-hidden="true"><i className="atmosphere-orb orb-one"/><i className="atmosphere-orb orb-two"/></div>
      <div className="hero-aurora" aria-hidden="true" data-testid="aurora-background">
        <Aurora colorStops={theme === "dark" ? ["#527849", "#a6cf8e", "#345b40"] : ["#87aa70", "#b6cc99", "#769674"]}
          speed={1.15} amplitude={1.15} blend={0.45} lightMode={theme === "light"} paused={!animated}/>
      </div>
      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{opacity:0}} animate={{opacity:1}}><span className="status-dot"/> OPEN TO INTERNSHIP OPPORTUNITIES</motion.div>
          <h1 aria-label="Reliable systems. Meaningful data." className="animated-headline">
            {animated ? <span aria-hidden="true"><BlurText text="Reliable systems." delay={100} className="headline-line"
              animationFrom={{ filter: "blur(8px)", opacity: 0.2 }}
              animationTo={[{ filter: "blur(3px)", opacity: 0.65 }, { filter: "blur(0px)", opacity: 1 }]} stepDuration={0.3}/>
              <BlurText text="Meaningful data." delay={130} className="headline-line headline-accent"
              animationFrom={{ filter: "blur(8px)", opacity: 0.2 }}
              animationTo={[{ filter: "blur(3px)", opacity: 0.65 }, { filter: "blur(0px)", opacity: 1 }]} stepDuration={0.35}/></span>
              : <>Reliable systems.<br/><span className="headline-accent">Meaningful data.</span></>}
          </h1>
          <motion.p className="hero-description" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.18}}>I'm Syed Ali Mustafa Wasti. I build the backend, data pipelines, and interfaces that turn complex problems into useful software.</motion.p>
          <motion.div className="hero-actions" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.24}}>
            <Magnet padding={20} magnetStrength={9} disabled={!animated || !finePointer}>
              <motion.button className="primary-button" whileHover={{y:-2}} whileTap={{scale:0.97}} onClick={()=>scrollTo("work")}>Explore my work <ArrowDown size={17}/></motion.button>
            </Magnet>
            <ExtLink href="./Syed-Ali-Mustafa-Wasti-CV.pdf" className="cv-link">View CV <ArrowUpRight size={16}/></ExtLink>
          </motion.div>
          <div className="hero-footnote"><MapPin size={15}/> Dubai, UAE <span>•</span> Computing & IT @ RIT Dubai</div>
        </div>
        <motion.div className="hero-terminal" onPointerEnter={()=>setTerminalHovered(true)} onPointerLeave={()=>setTerminalHovered(false)}
          onFocusCapture={()=>setTerminalFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setTerminalFocused(false);}}
          animate={{y:terminalFloating?[0,-8,0]:0}} transition={terminalFloating?{duration:6,repeat:Infinity,ease:"easeInOut"}:{duration:.2,repeat:0}}>
          <Profile animated={animated}/><div className="terminal-note"><Code2 size={15}/><span>Backend-first. Data-minded. Always learning.</span></div>
        </motion.div>
      </section>
      </div>
      <div className="impact wrap">
        <div className="impact-intro"><span className="section-label">ENGINEERING IN NUMBERS</span><span>Selected outcomes from my work</span></div>
        {[["140+","analytical reports reviewed"],["40%","infrastructure downtime reduced"],["50+","React components architected"]].map(([n,l])=><div className="impact-stat" key={n}><CountUp value={n} animated={animated}/><span>{l}</span></div>)}
      </div>
      <section id="work" className="work-section wrap">
        <Reveal><div className="section-heading"><div><span className="section-label">01 / SELECTED WORK</span><h2>Built to solve<br/>real problems.</h2></div><p>From student platforms to market analysis.<br/>A selection of projects and the engineering behind them.</p></div></Reveal>
        <LayoutGroup id="projects">
          <div className="project-filters" aria-label="Filter projects">{filters.map(f=><button aria-pressed={filter===f} onClick={()=>setFilter(f)} key={f} className={filter===f?"active":""} data-testid={`filter-${f}`}>
            {filter===f&&<motion.span layoutId="filter-pill" className="filter-pill" transition={spring}/>}<span className="filter-text">{f}</span><span className="filter-count">{f==="All work"?projects.length:projects.filter(p=>p.category===f).length}</span>
          </button>)}</div>
          <motion.div layout className="projects-grid"><AnimatePresence mode="popLayout">{projects.filter(p=>filter==="All work"||p.category===filter).map(p=><ProjectCard key={p.id} project={p}/>)}</AnimatePresence></motion.div>
        </LayoutGroup>
        <div className="work-note"><button className="text-link" onClick={()=>scrollTo("github-work")}>Explore code & contributions <ArrowDown size={15}/></button></div>
      </section>
      <GitHubWork/>
      <section className="experience-band" id="experience"><div className="wrap experience-layout">
        <Reveal className="experience-intro"><span className="section-label">02 / EXPERIENCE</span><h2>Learning by<br/>building.</h2><p>Hands-on experience across enterprise AI, infrastructure, and team leadership.</p><span className="experience-location"><MapPin size={16}/> Dubai, UAE</span></Reveal>
        <div className="experience-list">{experiences.map((e,i)=><article className="experience-item" key={e.company}>
          <button className="experience-toggle" onClick={()=>setActiveExperience(activeExperience===i?null:i)} aria-expanded={activeExperience===i} aria-controls={`experience-${i}`} data-testid={`experience-${i}`}>
            <span className="experience-index">0{i+1}</span><span><span className="experience-company">{e.company}</span><h3>{e.role}</h3><span className="experience-date">{e.date}</span></span><motion.span animate={{rotate:activeExperience===i?180:0}}><ChevronDown size={20}/></motion.span>
          </button>
          <AnimatePresence initial={false}>{activeExperience===i&&<motion.div id={`experience-${i}`} className="experience-content" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>
            <p>{e.summary}</p><ul>{e.points.map(point=><li key={point}>{point}</li>)}</ul>
          </motion.div>}</AnimatePresence>
        </article>)}</div>
      </div></section>
      <section id="about" className="about-section wrap">
        <Reveal><span className="section-label">03 / ABOUT & TOOLKIT</span><div className="about-layout"><div><h2>Curious by nature.<br/>Engineer by practice.</h2><p>I'm a Computing & Information Technology student at RIT Dubai, working across full-stack development, enterprise data platforms, and system infrastructure.</p><p>I enjoy connecting the layers: a secure API, a well-designed database, and an interface that makes the result useful. Outside of code, my interests include astronomy, computers, and AI/ML.</p>
          <div className="language-row"><span>English <small>Fluent</small></span><span>Urdu <small>Native</small></span><span>French <small>Intermediate</small></span></div>
        </div><div className="skills">
          {[["Languages","Java · Python · SQL · JavaScript · HTML · CSS"],["Application development","React 19 · Spring Boot · Node.js · REST APIs · JSON"],["Data & enterprise","Snowflake · SAP BW · SAP Datasphere · Power BI · MariaDB · SQLite"],["AI & backend workflows","Ollama · FastAPI · SQLAlchemy · Celery · JWT · RBAC"],["Version control","Git · GitHub · GitLab"]].map(([title,items])=><div className="skill-row" key={title}><h3>{title}</h3><p>{items}</p></div>)}
        </div></div></Reveal>
        <Reveal className="education"><span className="section-label">EDUCATION</span><div><h3>BSc Computing & Information Technology</h3><p>Rochester Institute of Technology Dubai</p><span>Database Management · Data Mining · UI & UX · Information Requirements Modelling</span><button className="education-course-link" onClick={()=>scrollTo("coursework")} data-testid="education-coursework">Explore all coursework <ArrowDown size={15}/></button></div><span className="education-date">JAN 2024 — DEC 2027</span></Reveal>
      </section>
      <Coursework/>
      <section id="contact" className="contact-section"><div className="wrap">
        <Reveal><div className="contact-top"><span className="section-label">05 / LET'S CONNECT</span><span><i className="status-dot"/> OPEN TO INTERNSHIPS</span></div>
          <div className="contact-layout"><div><h2>Good systems start<br/>with a conversation.</h2><p>Looking for a developer who thinks across backend, data, and AI? I'd love to hear what you're building.</p>
          <div className="contact-links"><a className="email-link" href={`mailto:${email}`}>{email}<ArrowUpRight size={24}/></a><div className="social-links"><ExtLink href={linkedin}><Linkedin size={16}/> LinkedIn <ArrowUpRight size={14}/></ExtLink><ExtLink href="https://github.com/VideoPants"><Github size={16}/> GitHub <ArrowUpRight size={14}/></ExtLink><button onClick={copyEmail} data-testid="copy-email">{copyStatus==="Email copied"?<Check size={16}/>:<Copy size={16}/>} Copy email</button></div><p className="copy-status" role="status">{copyStatus}</p></div></div>
          <ContactForm/>
          </div>
        </Reveal>
      </div></section>
    </main>
    <footer className="site-footer wrap"><span>© {new Date().getFullYear()} Syed Ali Mustafa Wasti</span><span>React · Motion · Anime.js · React Bits</span><button onClick={()=>scrollTo("top")}>Back to top <ArrowUpRight size={15}/></button></footer>
  </MotionConfig></MotionPreference.Provider>;
}
export default App;
