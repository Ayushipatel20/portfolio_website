import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue, useInView } from "framer-motion";
import {
  Mail, Phone, MapPin, ArrowRight, Download,
  Sparkles, Code2, Brain, Database, Wrench, Layers, GraduationCap,
  Award, Briefcase, ExternalLink, X, Search, ArrowUp, Star, GitFork,
  Check, Eye, EyeOff, BookOpen, Clock, Heart, Terminal, ShieldAlert
} from "lucide-react";
import Lenis from "lenis";
import { ThreeSpaceBackground } from "./ThreeSpaceBackground";
import { CursorTrail } from "./CursorTrail";
import Loader from "./Loader";
import profileImg from "@/assets/profile.jpg";
import { profile, education, experience, projects, certificates, type Project } from "@/lib/portfolio";
import { ThemeToggle } from "./ThemeToggle";
import { TiltWrapper } from "./TiltWrapper";
import { skillCategories, type Skill } from "@/lib/skillsData";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { ResumeDocument } from "./ResumePDF";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.69-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.05.78 2.13v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
  </svg>
);
const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" {...props}>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/>
  </svg>
);

/* ---------- Magnetic Button Wrapper ---------- */
function MagneticButton({ children, className, href, onClick, ...props }: any) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 12 });
  const springY = useSpring(y, { stiffness: 120, damping: 12 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - (rect.left + rect.width / 2);
    const py = e.clientY - (rect.top + rect.height / 2);
    x.set(px * 0.32);
    y.set(py * 0.32);
  };
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isLink = !!href;
  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {isLink ? (
        <a href={href} className={className} {...props}>
          {children}
        </a>
      ) : (
        <button onClick={onClick} className={className} {...props}>
          {children}
        </button>
      )}
    </motion.div>
  );
}

/* ---------- Counter Component ---------- */
function Counter({ value, suffix = "" }: { value?: number; suffix?: string }) {
  const safeValue = typeof value === "number" && !isNaN(value) && value > 0 ? Math.round(value) : 0;
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView || safeValue <= 0) {
      if (safeValue === 0) setCount(0);
      return;
    }
    let start = 0;
    const duration = 2000;
    const stepTime = Math.max(Math.abs(Math.floor(duration / safeValue)), 16);
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= safeValue) {
        clearInterval(timer);
        setCount(safeValue);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, safeValue]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ---------- Scroll Progress ---------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      style={{ scaleX: x, transformOrigin: "0% 50%", background: "var(--gradient-brand)" }}
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px]"
    />
  );
}

/* ---------- Navigation ---------- */
const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple scroll spy
      for (const section of nav) {
        const el = document.getElementById(section.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      const prev = scrollY.getPrevious();
      if (prev !== undefined && latest > prev && latest > 150) {
        setHidden(true);
      } else {
        setHidden(false);
      }
    });
  }, [scrollY]);

  return (
    <motion.header 
      variants={{ visible: { y: 0 }, hidden: { y: -100 } }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all ${scrolled ? "glass shadow-[var(--shadow-soft)]" : ""}`}>
          <a href="#top" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg text-sm font-bold text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]"
              style={{ background: "var(--gradient-brand)" }}>AP</span>
            <span className="hidden sm:inline text-foreground">Ayushi Patel</span>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {nav.map((n) => {
              const isActive = activeSection === n.id;
              return (
                <a key={n.id} href={`#${n.id}`}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition duration-300 ${
                    isActive ? "text-brand" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 -z-10 rounded-full bg-brand/10 border border-brand/20"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>
          <div className="hidden sm:flex items-center gap-3">
            <ThemeToggle />
            <a href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4.5 py-2 text-xs font-semibold text-background transition hover:opacity-90 hover:scale-[1.02]">
              Hire Me <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="flex sm:hidden items-center gap-3">
            <ThemeToggle />
            <button onClick={() => setOpen(!open)} className="rounded-full p-2 hover:bg-accent text-foreground" aria-label="Menu">
              <Layers className="h-5 w-5" />
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="glass mt-2 rounded-2xl p-3 lg:hidden space-y-1">
              {nav.map((n) => (
                <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground">
                  {n.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

/* ---------- Command Palette ---------- */
function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const commands = [
    { name: "Scroll to About", action: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "Scroll to Skills", action: () => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "Scroll to Experience", action: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "Scroll to Education", action: () => document.getElementById("education")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "Scroll to Projects", action: () => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "Scroll to Certificates", action: () => document.getElementById("certificates")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "Scroll to Contact", action: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
    { name: "Toggle Theme", action: () => {
      const el = document.querySelector(".theme-toggle") as HTMLElement;
      if (el) el.click();
    }},
    { name: "Open GitHub Profile", action: () => window.open(profile.github, "_blank") },
    { name: "Open LinkedIn Profile", action: () => window.open(profile.linkedin, "_blank") },
  ];

  const filtered = commands.filter((cmd) => cmd.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      {open && (
        <motion.div 
          className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <motion.div 
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            className="glass relative w-full max-w-md overflow-hidden rounded-2xl border border-border shadow-2xl p-4 flex flex-col gap-3"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search commands..." 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-xl border border-border bg-background/40 py-2.5 pl-10 pr-4 text-sm text-foreground outline-none focus:border-brand/50"
              />
            </div>
            
            <div className="max-h-[250px] overflow-y-auto space-y-1 pr-1">
              {filtered.map((cmd) => (
                <button
                  key={cmd.name}
                  onClick={() => {
                    cmd.action();
                    setOpen(false);
                  }}
                  className="w-full text-left rounded-xl px-3 py-2 text-xs font-semibold text-muted-foreground hover:bg-brand/10 hover:text-brand transition duration-200 flex items-center justify-between"
                >
                  <span>{cmd.name}</span>
                  <Terminal className="h-3 w-3 opacity-60" />
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="text-center py-4 text-xs text-muted-foreground">No commands found.</p>
              )}
            </div>
            <div className="text-[10px] text-muted-foreground border-t border-border/40 pt-2.5 text-center flex items-center justify-center gap-1">
              <span>Press <kbd className="bg-card px-1.5 py-0.5 rounded border border-border">Ctrl</kbd> + <kbd className="bg-card px-1.5 py-0.5 rounded border border-border">K</kbd> to toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Typewriter ---------- */
function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = words[i % words.length];
    const t = setTimeout(() => {
      if (!del) {
        setTxt(cur.slice(0, txt.length + 1));
        if (txt.length + 1 === cur.length) setTimeout(() => setDel(true), 1500);
      } else {
        setTxt(cur.slice(0, txt.length - 1));
        if (txt.length - 1 === 0) { setDel(false); setI(i + 1); }
      }
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  }, [txt, del, i, words]);
  return (
    <span className="text-gradient">
      {txt}
      <span className="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-[0.1em] bg-current animate-pulse" />
    </span>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const [isClient, setIsClient] = useState(false);
  useEffect(() => setIsClient(true), []);
  
  return (
    <section id="top" className="relative flex min-h-screen items-center pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3.5 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {profile.status}
          </motion.div>
          
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl text-foreground">
            {profile.first}<br />
            <span className="text-gradient">Patel.</span>
          </motion.h1>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="mt-5 text-2xl font-bold text-muted-foreground sm:text-3xl">
            <Typewriter words={profile.roles} />
          </motion.div>
          
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.tagline}
          </motion.p>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}
            className="mt-8 flex flex-wrap gap-4 items-center"
          >
            <MagneticButton href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:opacity-90 shadow-[0_4px_20px_rgba(255,255,255,0.08)]">
              View Projects <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href="#contact" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/45 px-6 py-3 text-sm font-semibold backdrop-blur hover:bg-accent text-foreground">
              <Mail className="h-4 w-4" /> Contact Me
            </MagneticButton>
            
            {isClient ? (
              <PDFDownloadLink document={<ResumeDocument />} fileName="Ayushi_Patel_Resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/45 px-6 py-3 text-sm font-semibold backdrop-blur hover:bg-accent text-foreground">
                {({ loading }) => (
                  <>
                    <Download className="h-4 w-4" /> {loading ? 'Generating...' : 'Resume'}
                  </>
                )}
              </PDFDownloadLink>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/45 px-6 py-3 text-sm font-semibold backdrop-blur hover:bg-accent text-foreground opacity-50 cursor-not-allowed">
                <Download className="h-4 w-4" /> Resume
              </span>
            )}
          </motion.div>
          
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}
            className="mt-8 flex items-center gap-3 text-muted-foreground">
            {[
              { href: profile.github, icon: Github, label: "GitHub" },
              { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`, icon: Mail, label: "Email" },
              { href: `tel:${profile.phone}`, icon: Phone, label: "Phone" },
            ].map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card/40 backdrop-blur transition hover:bg-accent hover:text-foreground hover:scale-110 shadow-sm">
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <div className="ml-2 hidden items-center gap-1.5 text-xs sm:flex font-semibold">
              <MapPin className="h-3.5 w-3.5 text-brand" /> {profile.location}
            </div>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
          className="relative mx-auto aspect-square w-full max-w-md">
          <TiltWrapper className="w-full h-full block">
          <div className="absolute inset-0 rounded-full blur-3xl opacity-60"
            style={{ background: "conic-gradient(from 0deg, oklch(0.72 0.18 265), oklch(0.75 0.2 320), oklch(0.78 0.15 200), oklch(0.72 0.18 265))" }} />
          <div className="absolute inset-4 animate-spin-slow rounded-full opacity-80"
            style={{ background: "conic-gradient(from 0deg, transparent 60%, oklch(0.85 0.15 265) 80%, transparent 100%)", padding: 2, WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }} />
          <div className="absolute inset-8 overflow-hidden rounded-full border border-border shadow-[var(--shadow-glow)]">
            <img src={profileImg} alt="Ayushi Patel" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
          </div>
          </TiltWrapper>
          {/* floating chips */}
          {[
            { Icon: Brain, label: "AI / ML", cls: "-top-2 left-6", d: 0 },
            { Icon: Code2, label: "Full Stack", cls: "top-16 -right-4", d: 0.4 },
            { Icon: Sparkles, label: "MERN", cls: "bottom-8 -left-4", d: 0.8 },
          ].map(({ Icon, label, cls, d }) => (
            <motion.div key={label}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: d, ease: "easeInOut" }}
              className={`absolute glass flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${cls} shadow-md`}>
              <Icon className="h-3.5 w-3.5" style={{ color: "oklch(0.78 0.15 265)" }} /> {label}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Section({ id, kicker, title, children }: { id: string; kicker: string; title: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}
          className="mb-12 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--gradient-brand)" }} /> {kicker}
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-foreground">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  const info = [
    { k: "Name", v: profile.name },
    { k: "Email", v: profile.email },
    { k: "Phone", v: profile.phone },
    { k: "Location", v: profile.location },
    { k: "Languages", v: profile.languages.join(", ") },
    { k: "Degree", v: profile.degree },
    { k: "Status", v: profile.status },
  ];
  const traits = ["Quick learner", "Team player", "Strong communicator", "Continuous learner"];
  return (
    <Section id="about" kicker="About"
      title={<>Engineer at the intersection of <span className="text-gradient">AI and craft</span>.</>}>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between shadow-lg">
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              I'm a <span className="text-foreground font-semibold">B.Sc. (CA & IT) graduate</span> from Gujarat University,
              currently pursuing my <span className="text-foreground font-semibold">M.Sc. in AI & Machine Learning</span>. My
              work sits between machine-learning research and shipping polished full-stack products — the kind that feel
              fast, clear, and considered.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              I'm passionate about using AI to solve real-world problems, and equally obsessive about the details of the
              UI that surrounds it. I love clean architecture, thoughtful design systems, and code that a teammate can pick
              up without a manual.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {traits.map((t) => (
              <span key={t} className="rounded-full border border-border bg-card/60 px-3.5 py-1 text-xs text-muted-foreground font-semibold">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 shadow-lg">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">Personal Info</h3>
          <dl className="divide-y divide-border/60">
            {info.map((i) => (
              <div key={i.k} className="grid grid-cols-[110px_1fr] gap-4 py-3.5 text-sm">
                <dt className="text-muted-foreground font-medium">{i.k}</dt>
                <dd className="font-semibold text-foreground">{i.v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------- Skills ---------- */
interface SkillCardProps {
  skill: Skill;
  index: number;
}

function SkillCard({ skill, index }: SkillCardProps) {
  const Icon = skill.icon;
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
  };

  // SVG Progress Ring params
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (skill.level / 100) * circumference;

  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <TiltWrapper className="w-full h-full block">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.015, 0.15) }}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="group relative flex items-center justify-between rounded-2xl border border-border bg-card/25 p-4 backdrop-blur-md transition-all duration-300 hover:bg-card/40 cursor-default overflow-hidden"
              style={{
                borderColor: hovered ? `${skill.color}35` : "var(--color-border)",
                boxShadow: hovered ? `0 10px 30px -15px ${skill.color}30` : "none"
              }}
            >
              {/* Radial glow follow */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(90px circle at var(--x, 50%) var(--y, 50%), ${skill.color}15, transparent 65%)`
                }}
              />
              
              <div className="flex items-center gap-3">
                <div 
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-background/60 transition-all duration-300 group-hover:scale-105"
                  style={{
                    color: skill.color,
                    borderColor: hovered ? `${skill.color}45` : "var(--color-border)",
                    boxShadow: hovered ? `0 0 10px -3px ${skill.color}30` : "none"
                  }}
                >
                  <Icon className="h-4.5 w-4.5 transition-transform duration-300 group-hover:rotate-6" />
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-wide text-foreground/90 transition-colors group-hover:text-foreground">
                    {skill.name}
                  </h4>
                  <span className="text-[9px] font-semibold text-muted-foreground mt-0.5 block">
                    {skill.level >= 90 ? "Expert" : skill.level >= 80 ? "Advanced" : "Intermediate"}
                  </span>
                </div>
              </div>

              {/* Glowing Proficiency Progress Ring */}
              <div className="relative h-8 w-8 shrink-0">
                <svg className="h-full w-full -rotate-90">
                  <circle cx="16" cy="16" r={radius} className="stroke-muted/10" strokeWidth="2.5" fill="transparent" />
                  <motion.circle
                    cx="16" cy="16" r={radius}
                    strokeWidth="2.5"
                    fill="transparent"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    whileInView={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    viewport={{ once: true }}
                    style={{ 
                      stroke: skill.color,
                      filter: hovered ? `drop-shadow(0 0 4px ${skill.color}80)` : "none"
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-[8px] font-bold font-mono text-muted-foreground group-hover:text-foreground">
                  {skill.level}%
                </div>
              </div>
            </motion.div>
          </TiltWrapper>
        </TooltipTrigger>
        <TooltipContent side="top" className="bg-popover border border-border text-foreground px-3 py-1.5 text-xs rounded-xl shadow-lg backdrop-blur-md">
          <p className="font-bold">{skill.name}</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            Verified Knowledge · <span style={{ color: skill.color }} className="font-bold">{skill.level}% Proficiency</span>
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

function Skills() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCategories = skillCategories.map(cat => {
    const categoryMatches = activeCategory === "All" || cat.category === activeCategory;
    const matchingSkills = cat.skills.filter(skill => 
      skill.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    return {
      ...cat,
      skills: categoryMatches ? matchingSkills : []
    };
  }).filter(cat => cat.skills.length > 0);

  const tabs = ["All", ...skillCategories.map(c => c.category)];

  const getTabLabel = (catName: string) => {
    if (catName === "All") return "All Skills";
    if (catName === "Programming Languages") return "Programming";
    if (catName === "Frontend Development") return "Frontend";
    if (catName === "Backend Development") return "Backend";
    if (catName === "Artificial Intelligence & Machine Learning") return "AI & ML";
    if (catName === "Cloud & DevOps") return "Cloud/DevOps";
    if (catName === "Computer Science Fundamentals") return "CS Theory";
    if (catName === "Tools & Technologies") return "Tools";
    return catName;
  };

  return (
    <Section id="skills" kicker="Skills"
      title={<>The full stack — <span className="text-gradient">from model to UI</span>.</>}>
      
      {/* Search and Filters */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Search */}
        <div className="relative w-full md:max-w-xs">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-border bg-card/20 px-9 py-2 text-sm text-foreground outline-none transition focus:border-brand focus:ring-1 focus:ring-brand backdrop-blur-md"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground font-semibold"
            >
              Clear
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex w-full gap-2 overflow-x-auto pb-2 md:w-auto md:pb-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {tabs.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveCategory(tab)}
                className={`relative shrink-0 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition duration-300 border ${
                  isActive
                    ? "border-brand/40 bg-brand/10 text-brand"
                    : "border-border bg-card/10 text-muted-foreground hover:border-white/10 hover:text-foreground hover:bg-card/20"
                }`}
              >
                {getTabLabel(tab)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Display */}
      <div className="space-y-10">
        <AnimatePresence mode="popLayout">
          {filteredCategories.map((cat) => (
            <motion.div
              key={cat.category}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-2 border-b border-border/60 pb-2">
                <span className="text-base">{cat.emoji}</span>
                <h3 className="text-sm font-extrabold tracking-tight text-foreground/90 uppercase">
                  {cat.category}
                </h3>
                <span className="text-[10px] text-muted-foreground ml-auto bg-card/30 px-2 py-0.5 rounded-full border border-border font-bold">
                  {cat.skills.length} {cat.skills.length === 1 ? "skill" : "skills"}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {cat.skills.map((skill, skillIdx) => (
                  <SkillCard
                    key={skill.name}
                    skill={skill}
                    index={skillIdx}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredCategories.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <p className="text-sm text-muted-foreground font-semibold">No skills found matching your search.</p>
            <button 
              onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
              className="mt-3 rounded-xl border border-brand/30 bg-brand/10 px-4 py-2 text-xs font-bold text-brand hover:bg-brand/20 transition"
            >
              Reset Filters
            </button>
          </motion.div>
        )}
      </div>
    </Section>
  );
}

/* ---------- Experience ---------- */
function Experience() {
  return (
    <Section id="experience" kicker="Experience"
      title={<>Work, research, and <span className="text-gradient">everything in between</span>.</>}>
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border/60 sm:left-1/2" />
        <div className="space-y-10">
          {experience.map((e, i) => (
            <motion.div key={e.role}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`relative grid gap-4 sm:grid-cols-2 ${i % 2 ? "sm:[&>*:first-child]:col-start-2" : ""}`}>
              <div className={`sm:pr-10 ${i % 2 ? "sm:col-start-2 sm:pr-0 sm:pl-10" : ""}`}>
                <div className="glass rounded-3xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 shadow-md">
                  <div className="mb-2.5 flex items-center gap-2 text-xs font-bold text-brand">
                    <Briefcase className="h-3.5 w-3.5" /> {e.period}
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{e.role}</h3>
                  <p className="text-sm font-semibold text-muted-foreground">{e.org}</p>
                  <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--gradient-brand)" }} />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <span className="absolute left-4 top-6 h-3.5 w-3.5 -translate-x-1/2 rounded-full ring-4 ring-background sm:left-1/2 shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                style={{ background: "var(--gradient-brand)" }} />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- Education ---------- */
function Education() {
  return (
    <Section id="education" kicker="Education"
      title={<>Academic <span className="text-gradient">foundation</span>.</>}>
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((e, i) => (
          <motion.div key={e.degree}
            initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="glass rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="mb-5 flex items-start justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-border bg-background/60 text-brand">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-border bg-background/60 px-3.5 py-1 text-xs font-bold text-muted-foreground">{e.period}</span>
              </div>
              <h3 className="text-xl font-bold text-foreground leading-snug">{e.degree}</h3>
              <p className="mt-1 text-sm font-semibold text-brand">{e.field}</p>
              <p className="mt-1 text-sm font-bold text-muted-foreground">{e.school}</p>
            </div>
            
            <div className="mt-5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/10 bg-emerald-500/5 px-3 py-1 text-xs font-bold text-emerald-400">
                <Award className="h-3.5 w-3.5" /> {e.status}
              </div>
              <div className="mt-5 border-t border-border/40 pt-4">
                <p className="mb-2 text-[10px] uppercase tracking-wider text-muted-foreground font-extrabold">Core Coursework</p>
                <div className="flex flex-wrap gap-1.5">
                  {e.coursework.map((c) => (
                    <span key={c} className="rounded-lg border border-border bg-background/40 px-2.5 py-1 text-xs text-muted-foreground font-semibold">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Projects ---------- */
function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <TiltWrapper className="block h-full">
      <motion.button
        onClick={onOpen}
        initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        whileHover={{ y: -6 }}
        className="group relative h-full w-full overflow-hidden rounded-3xl border border-border bg-card/25 p-6 text-left backdrop-blur transition hover:border-white/20 shadow-lg flex flex-col justify-between"
      >
        <div className={`absolute -inset-px rounded-3xl opacity-0 blur-2xl transition group-hover:opacity-40 bg-gradient-to-br ${p.accent}`} />
        <div className="relative w-full flex flex-col h-full justify-between">
          <div>
            {p.image ? (
              <div className="mb-5 flex h-44 w-full overflow-hidden rounded-2xl border border-border">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
            ) : (
              <div className={`mb-5 flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-border bg-gradient-to-br ${p.accent}`}>
                <div className="relative">
                  <div className="absolute inset-0 blur-2xl opacity-60 bg-white/40" />
                  <span className="relative text-4xl font-extrabold text-white/90">{p.title.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                </div>
              </div>
            )}
            <div className="mb-2.5 flex items-center gap-2">
              <span className="rounded-full border border-border bg-background/60 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{p.category}</span>
            </div>
            <h3 className="text-xl font-bold text-foreground leading-snug">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-2 leading-relaxed">{p.short}</p>
          </div>
          <div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.tech.slice(0, 4).map((t) => (
                <span key={t} className="rounded-lg border border-border bg-background/40 px-2.5 py-0.5 text-[10px] text-muted-foreground font-semibold">{t}</span>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-1 text-xs font-bold text-brand group-hover:translate-x-1 transition-transform duration-300">
              View Case Study <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </motion.button>
    </TiltWrapper>
  );
}

function ProjectModal({ p, onClose }: { p: Project | null; onClose: () => void }) {
  // Generate challenges/solutions context dynamically if not present in portfolio data
  const dynamicDetail = p ? (() => {
    const t = p.title.toLowerCase();
    if (t.includes("mushroom")) {
      return {
        challenge: "Handling complex imbalanced categorical features and ensuring model interpretability for critical classifications.",
        solution: "Implemented Random Forest feature importance algorithms, precision-recall curve metrics, and robust categorical encoding."
      };
    } else if (t.includes("job portal")) {
      return {
        challenge: "Securing role-based route permissions and handling concurrent applicant tracking operations securely.",
        solution: "Designed modular JWT token authorization middleware combined with indexing optimization in MongoDB."
      };
    } else if (t.includes("todo")) {
      return {
        challenge: "Preventing laggy list UI transitions when executing heavy database update operations.",
        solution: "Implemented optimistic UI updates using React state variables, syncing asynchronously with backend REST APIs."
      };
    } else if (t.includes("home service")) {
      return {
        challenge: "Routing scheduling booking conflicts between multiple service providers in real-time.",
        solution: "Built scheduling calendar constraints in MySQL database queries, preventing overlapping reservations."
      };
    } else {
      return {
        challenge: "Managing real-time database transactions under high concurrency conditions.",
        solution: "Designed transactional locks and optimized database schemas to guarantee strict client allocations."
      };
    }
  })() : null;

  return (
    <AnimatePresence>
      {p && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center p-4 overflow-y-auto"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 20 }}
            className="glass relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl space-y-6">
            
            <button onClick={onClose} className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-border hover:bg-accent z-10 bg-background/60 backdrop-blur-md text-foreground">
              <X className="h-4 w-4" />
            </button>
            
            {p.image ? (
              <div className="w-full h-56 sm:h-72 overflow-hidden rounded-2xl border border-border bg-black/20">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
              </div>
            ) : (
              <div className={`w-full h-48 flex items-center justify-center rounded-2xl border border-border bg-gradient-to-br ${p.accent}`}>
                <span className="text-6xl font-extrabold text-white/90">{p.title.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
              </div>
            )}
            
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="rounded-full border border-border bg-background/60 px-3.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{p.category}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground leading-tight">{p.title}</h3>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">{p.full}</p>
            </div>

            {/* Key Features */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-brand flex items-center gap-2">
                <Check className="h-4 w-4" /> Key Features
              </h4>
              <ul className="grid gap-2 text-sm sm:grid-cols-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Challenges & Solutions */}
            {dynamicDetail && (
              <div className="grid gap-4 sm:grid-cols-2 pt-4 border-t border-border/40 text-xs sm:text-sm">
                <div className="space-y-2 p-4 rounded-2xl bg-red-500/5 border border-red-500/10">
                  <h4 className="font-bold text-red-400 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
                    <ShieldAlert className="h-4 w-4" /> Technical Challenge
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">{dynamicDetail.challenge}</p>
                </div>
                <div className="space-y-2 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10">
                  <h4 className="font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
                    <Check className="h-4 w-4" /> Implemented Solution
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">{dynamicDetail.solution}</p>
                </div>
              </div>
            )}

            {/* Tech stack & Actions */}
            <div className="space-y-4 pt-4 border-t border-border/40">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Technologies Used</h4>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-lg border border-border bg-background/50 px-3 py-1 text-xs text-foreground font-semibold">{t}</span>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 pt-2">
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/60 px-5 py-2.5 text-sm font-semibold hover:bg-accent text-foreground transition">
                    <Github className="h-4.5 w-4.5" /> Source Code
                  </a>
                )}
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-2.5 text-sm font-semibold text-background hover:opacity-90 transition shadow-md">
                    <ExternalLink className="h-4.5 w-4.5" /> Live Preview
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Projects({ items }: { items: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>("All");
  const cats = ["All", "AI/ML", "Full Stack", "Web"];
  const list = items.filter((p) => filter === "All" || p.category === filter);
  return (
    <Section id="projects" kicker="Featured Projects"
      title={<>Selected <span className="text-gradient">work</span>.</>}>
      <div className="mb-8 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide transition ${filter === c ? "border-foreground bg-foreground text-background" : "border-border bg-card/40 text-muted-foreground hover:bg-accent hover:text-foreground"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => <ProjectCard key={p.slug} p={p} onOpen={() => setActive(p)} />)}
      </div>
      <ProjectModal p={active} onClose={() => setActive(null)} />
    </Section>
  );
}

/* ---------- GitHub ---------- */
type GhUser = { name: string; login: string; avatar_url: string; bio: string; followers: number; following: number; public_repos: number; html_url: string };
type GhRepo = { id: number; name: string; description: string; html_url: string; stargazers_count: number; forks_count: number; language: string | null };

function GitHubSection() {
  const [user, setUser] = useState<GhUser | null>(null);
  const [repos, setRepos] = useState<GhRepo[]>([]);
  useEffect(() => {
    fetch(`https://api.github.com/users/${profile.githubUser}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && d.login && typeof d.public_repos === "number") {
          setUser(d);
        }
      })
      .catch(() => {});

    fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=6`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d)) {
          setRepos(d);
        }
      })
      .catch(() => {});
  }, []);
  return (
    <Section id="github" kicker="GitHub" title={<>Live from <span className="text-gradient">the terminal</span>.</>}>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass rounded-3xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 shadow-lg flex flex-col justify-between">
          {user ? (
            <>
              <div className="flex items-center gap-4">
                <img src={user.avatar_url} alt={user.login} className="h-16 w-16 rounded-full border border-border" />
                <div>
                  <div className="font-bold text-foreground">{user.name || user.login}</div>
                  <div className="text-sm text-brand font-semibold">@{user.login}</div>
                </div>
              </div>
              {user.bio && <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{user.bio}</p>}
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                {[
                  { l: "Repos", v: user.public_repos }, 
                  { l: "Followers", v: user.followers }, 
                  { l: "Following", v: user.following }
                ].map((s) => (
                  <div key={s.l} className="rounded-2xl border border-border bg-background/40 p-3">
                    <div className="text-2xl font-bold text-foreground">
                      <Counter value={s.v} />
                    </div>
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
              <a href={user.html_url} target="_blank" rel="noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background/60 px-4 py-2.5 text-sm font-semibold hover:bg-accent transition text-foreground">
                <Github className="h-4.5 w-4.5" /> View GitHub Profile
              </a>
              <img className="mt-4 w-full rounded-xl border border-border" alt="contributions"
                src={`https://ghchart.rshah.org/6366f1/${profile.githubUser}`} loading="lazy" />
            </>
          ) : (
            <div className="h-64 animate-pulse rounded-3xl bg-muted/40" />
          )}
        </motion.div>
        
        <div className="grid gap-3 sm:grid-cols-2">
          {(repos.length ? repos : Array.from({ length: 6 })).map((r, i) => (
            <motion.a key={i} href={(r as GhRepo)?.html_url ?? "#"} target="_blank" rel="noreferrer"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="glass group rounded-3xl p-5 transition border border-white/10 hover:border-white/20 hover:scale-[1.01] transition-all duration-300 shadow-md flex flex-col justify-between">
              {r ? (
                <>
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="font-bold text-foreground group-hover:text-gradient leading-tight">{(r as GhRepo).name}</div>
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground group-hover:text-brand transition-colors" />
                    </div>
                    <p className="line-clamp-2 min-h-[2.5rem] text-xs text-muted-foreground leading-relaxed">
                      {(r as GhRepo).description || "No description provided."}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-4 text-[10px] text-muted-foreground font-semibold">
                    {(r as GhRepo).language && (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full" style={{ background: "var(--gradient-brand)" }} />
                        {(r as GhRepo).language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" /> {(r as GhRepo).stargazers_count}</span>
                    <span className="inline-flex items-center gap-1"><GitFork className="h-3.5 w-3.5" /> {(r as GhRepo).forks_count}</span>
                  </div>
                </>
              ) : <div className="h-24 animate-pulse rounded bg-muted/40" />}
            </motion.a>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- Certificates ---------- */
function Certificates({ items }: { items: any[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [selectedCert, setSelectedCert] = useState<{title: string, image?: string} | null>(null);
  const cats = ["All", "AI", "Technical", "Workshop", "Academic"];
  const list = items.filter((c) =>
    (cat === "All" || c.category === cat) &&
    (c.title.toLowerCase().includes(q.toLowerCase()) || c.issuer.toLowerCase().includes(q.toLowerCase()))
  );
  return (
    <Section id="certificates" kicker="Certificates" title={<>Learning, <span className="text-gradient">documented</span>.</>}>
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search certificates..."
            className="w-full rounded-full border border-border bg-card/45 py-2 pl-10 pr-4 text-sm outline-none backdrop-blur focus:border-foreground/40" />
        </div>
        <div className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${cat === c ? "border-foreground bg-foreground text-background" : "border-border bg-card/40 text-muted-foreground hover:bg-accent"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 grid-cols-1">
        {list.map((c, i) => (
          <TiltWrapper key={c.title} className="block w-full">
            <motion.div
              initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="glass group relative overflow-hidden rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-stretch border border-white/10 hover:border-white/20 transition-all duration-300">
              
              {/* Left Column - Certificate Preview */}
              <div className="w-full md:w-[38%] flex flex-col items-center justify-between gap-4">
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black/30 border border-white/5 flex items-center justify-center p-2 group-hover:scale-[1.01] transition-transform duration-500">
                  {c.image ? (
                    <img src={c.image} alt={c.title} className="h-full w-full object-contain rounded-xl" />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full w-full text-muted-foreground gap-3">
                      <Award className="h-16 w-16 text-brand/60 animate-pulse" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/80 text-center px-4">Academic Accomplishment</span>
                    </div>
                  )}
                </div>
                
                {/* Verified Badge */}
                <div className="w-full flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/10 bg-emerald-500/5 py-2.5 text-xs font-semibold text-emerald-400">
                  <Check className="h-3.5 w-3.5" /> Verified {c.issuer} Certificate
                </div>
              </div>
              
              {/* Right Column - Information Details */}
              <div className="w-full md:w-[62%] flex flex-col justify-between gap-6">
                <div>
                  <span className="inline-block rounded-full bg-brand/10 border border-brand/20 px-3 py-1 text-xs font-medium text-brand mb-3 uppercase tracking-wider">
                    {c.category} Certification
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground leading-snug">{c.title}</h3>
                  <p className="mt-1 text-base text-brand font-semibold">{c.issuer}</p>
                  
                  {/* Grid details */}
                  <div className="mt-5 grid grid-cols-2 gap-4 border-t border-b border-border/40 py-4 text-xs sm:text-sm">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-0.5">Programme</span>
                      <span className="font-semibold text-foreground">{c.category === "AI" ? "Artificial Intelligence" : c.category === "Technical" ? "Job Simulation" : "Academic Degree"}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-0.5">Institute</span>
                      <span className="font-semibold text-foreground">{c.issuer}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-0.5">Issued Year</span>
                      <span className="font-semibold text-foreground">{c.year}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-0.5">Status / Grade</span>
                      <span className="font-semibold text-foreground">{c.result || "Verified Credentials"}</span>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <p className="mt-4 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {c.category === "AI" 
                      ? `Successfully completed the educational credential program in ${c.title}. Gained foundational knowledge and practical validation working with core machine learning algorithms, model training, and AI concepts.` 
                      : c.category === "Technical" 
                      ? `Successfully completed the simulated technical training curriculum, analyzing data matrices, building dashboards, and presenting insights on real-world business scenarios.`
                      : `Successfully earned academic qualification at ${c.issuer}, completing formal coursework and exams in Computer Applications & Information Technology.`}
                  </p>
                </div>
                
                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {c.image ? (
                    <button onClick={() => setSelectedCert(c)} className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brand-3 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(140,80,255,0.2)] hover:opacity-95 transition cursor-pointer">
                      <Eye className="h-4 w-4" /> View Certificate
                    </button>
                  ) : (
                    <button disabled className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-muted/10 py-3 text-sm font-semibold text-muted-foreground cursor-not-allowed">
                      <EyeOff className="h-4 w-4" /> Preview Unavailable
                    </button>
                  )}
                  
                  {c.image ? (
                    <a href={c.image} download={`${c.title.replace(/\s+/g, '_')}.png`} target="_blank" rel="noreferrer" className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card/30 py-3 text-sm font-semibold text-foreground hover:bg-accent transition text-center cursor-pointer">
                      <Download className="h-4 w-4" /> Download Certificate
                    </a>
                  ) : (
                    <button disabled className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-border/20 bg-muted/5 py-3 text-sm font-semibold text-muted-foreground cursor-not-allowed">
                      <Download className="h-4 w-4" /> Download Unavailable
                    </button>
                  )}
                </div>
              </div>

            </motion.div>
          </TiltWrapper>
        ))}
      </div>

      <AnimatePresence>
        {selectedCert && selectedCert.image && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center p-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={() => setSelectedCert(null)} />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: 20 }}
              className="glass relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl p-2 sm:p-4 border border-border shadow-2xl text-foreground">
              <button onClick={() => setSelectedCert(null)} className="absolute right-6 top-6 grid h-8 w-8 place-items-center rounded-full border border-border bg-background/60 hover:bg-accent z-10 backdrop-blur-md text-foreground">
                <X className="h-4 w-4" />
              </button>
              <div className="flex w-full overflow-hidden rounded-2xl bg-card">
                <img src={selectedCert.image} alt={selectedCert.title} className="h-auto w-full object-contain max-h-[80vh]" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    const f = new FormData(e.currentTarget);
    const data = {
      name: f.get("name"),
      email: f.get("email"),
      subject: f.get("subject") || "Portfolio inquiry",
      message: f.get("message"),
      date_time: new Date().toLocaleString(),
      user_agent: window.navigator.userAgent,
    };

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      
      if (res.ok) {
        setStatus("success");
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setErrorMessage(result.error || "Failed to send message");
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage("Could not connect to server");
    }
  };
  return (
    <Section id="contact" kicker="Contact" title={<>Let's build <span className="text-gradient">something great</span>.</>}>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 shadow-lg flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-foreground">Get in touch</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              I'm open to internships, full-time roles, and freelance collaborations. Drop a line — I usually reply within a day.
            </p>
          </div>
          <div className="mt-6 space-y-3">
            {[
              { icon: Mail, label: profile.email, href: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}` },
              { icon: Phone, label: profile.phone, href: `tel:${profile.phone}` },
              { icon: MapPin, label: profile.location, href: `https://www.google.com/maps?q=Ahmedabad` },
              { icon: Github, label: "github.com/Ayushipatel20", href: profile.github },
              { icon: Linkedin, label: "linkedin.com/in/patel-ayushi", href: profile.linkedin },
            ].map((c) => {
              const isNative = c.href.startsWith("mailto:") || c.href.startsWith("tel:");
              return (
                <a key={c.label} href={c.href} {...(!isNative ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-background/40 p-3.5 text-sm transition hover:bg-accent text-foreground font-semibold">
                  <c.icon className="h-4.5 w-4.5 text-brand" />
                  <span>{c.label}</span>
                </a>
              );
            })}
          </div>
        </motion.div>
        <motion.form onSubmit={submit}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="glass rounded-3xl p-6 sm:p-8 border border-white/10 hover:border-white/20 transition-all duration-300 shadow-lg">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Name</span>
              <input required name="name" className="w-full rounded-xl border border-border bg-background/40 px-3 py-2.5 text-sm text-foreground outline-none focus:border-brand/40" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Email</span>
              <input required type="email" name="email" className="w-full rounded-xl border border-border bg-background/40 px-3 py-2.5 text-sm text-foreground outline-none focus:border-brand/40" />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Subject</span>
            <input name="subject" className="w-full rounded-xl border border-border bg-background/40 px-3 py-2.5 text-sm text-foreground outline-none focus:border-brand/40" />
          </label>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Message</span>
            <textarea required name="message" rows={5} className="w-full resize-none rounded-xl border border-border bg-background/40 px-3 py-2.5 text-sm text-foreground outline-none focus:border-brand/40" />
          </label>
          <button type="submit" disabled={status === "loading" || status === "success"}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition hover:opacity-90 disabled:opacity-50 cursor-pointer shadow-md">
            {status === "loading" ? "Sending..." : status === "success" ? "Message Sent!" : "Send message"} <ArrowRight className="h-4 w-4" />
          </button>
          
          {status === "success" && (
            <p className="mt-4 text-xs font-bold text-green-500">Your message was sent successfully. I'll get back to you soon!</p>
          )}
          {status === "error" && (
            <p className="mt-4 text-xs font-bold text-red-500">{errorMessage}</p>
          )}
        </motion.form>
      </div>
    </Section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="relative border-t border-border py-12 bg-[#070709]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-bold text-foreground">
            <span className="grid h-8 w-8 place-items-center rounded-lg text-sm font-bold text-white shadow-[0_0_10px_rgba(139,92,246,0.3)]" style={{ background: "var(--gradient-brand)" }}>AP</span>
            Ayushi Patel
          </div>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">AI & ML Engineer building thoughtful software.</p>
        </div>
        <div>
          <div className="mb-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Quick Links</div>
          <ul className="space-y-2 text-xs font-semibold">
            {["projects", "certificates", "education", "skills"].map((s) => (
              <li key={s}><a href={`#${s}`} className="text-muted-foreground hover:text-brand transition-colors capitalize">{s}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Connect</div>
          <ul className="space-y-2 text-xs font-semibold">
            <li><a href={profile.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-brand transition-colors">GitHub</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-brand transition-colors">LinkedIn</a></li>
            <li><a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-brand transition-colors">Email</a></li>
            <li><a href={`tel:${profile.phone}`} className="text-muted-foreground hover:text-brand transition-colors">Phone</a></li>
          </ul>
        </div>
        <div>
          <div className="mb-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Location</div>
          <p className="text-sm text-muted-foreground font-semibold">{profile.location}</p>
          <a href="#top" className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors">
            Back to top <ArrowUp className="h-3.5 w-3.5 text-brand" />
          </a>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-border/40 px-4 pt-6 text-xs text-muted-foreground sm:flex-row font-medium">
        <div>© {new Date().getFullYear()} Ayushi Patel. Crafted with care.</div>
        <div>Built with React, TanStack Start, Tailwind & Framer Motion.</div>
      </div>
    </footer>
  );
}

/* ---------- Page ---------- */
export default function Portfolio({ initialProjects, initialCertificates }: { initialProjects?: Project[]; initialCertificates?: any[] }) {
  const projectList = initialProjects || projects;
  const certList = initialCertificates || certificates;

  useEffect(() => {
    // Instantiate Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="relative min-h-screen text-foreground select-text selection:bg-brand/20">
      <Loader />
      <ThreeSpaceBackground />
      <CursorTrail />
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Projects items={projectList} />
      <GitHubSection />
      <Certificates items={certList} />
      <Contact />
      <Footer />
      <CommandPalette />
    </div>
  );
}
