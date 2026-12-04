import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  Download,
  Sparkles,
  Code2,
  Brain,
  Database,
  Layers,
  GraduationCap,
  Award,
  ExternalLink,
  X,
  Search,
  ArrowUp,
  Star,
  GitFork,
  Check,
  Eye,
  Cpu,
  Zap,
  Terminal,
  Send,
  Globe,
  Bot,
  Rocket,
  Coffee,
  Heart,
  MessageSquare,
  Menu,
} from "lucide-react";

import profileImg from "@/assets/profile.jpg";
import {
  profile,
  education,
  experience,
  projects,
  certificates,
  type Project,
} from "@/lib/portfolio";
import { skillCategories } from "@/lib/skillsData";
import Loader from "./Loader";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.69-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.05.78 2.13v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="1em" height="1em" {...props}>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);

/* ---------- Animated Neural Network Canvas Background ---------- */
function NeuralNetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -1000, y: -1000 };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const nodeCount = Math.min(85, Math.max(45, Math.floor((width * height) / 18000)));
    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 1.1,
      pulse: Math.random() * Math.PI * 2,
    }));

    const maxDistance = 155;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle deep navy radial depth over pure void black
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.35,
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.75,
      );
      bgGrad.addColorStop(0, "rgba(15, 23, 42, 0.25)");
      bgGrad.addColorStop(0.55, "rgba(3, 7, 18, 0.15)");
      bgGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;
        node.pulse += 0.02;

        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Subtle mouse proximity attraction/glow
        const dxMouse = mouse.x - node.x;
        const dyMouse = mouse.y - node.y;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        if (distMouse < 180 && distMouse > 1) {
          node.x += (dxMouse / distMouse) * 0.25;
          node.y += (dyMouse / distMouse) * 0.25;
        }

        // Draw edges between nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.28;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Edge to mouse cursor if near
        if (distMouse < 170) {
          const mAlpha = (1 - distMouse / 170) * 0.35;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(96, 165, 250, ${mAlpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Draw glowing blue vertex node
        const glowRadius = node.radius + Math.sin(node.pulse) * 0.35;
        ctx.beginPath();
        ctx.arc(node.x, node.y, Math.max(0.8, glowRadius), 0, Math.PI * 2);
        ctx.fillStyle = distMouse < 170 ? "rgba(147, 197, 253, 0.9)" : "rgba(96, 165, 250, 0.55)";
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 bg-black overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

/* ---------- Scroll Progress ---------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400"
      style={{ scaleX }}
    />
  );
}

/* ---------- Top Navigation Bar ---------- */
const NAV_ITEMS = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certificates", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${scrolled ? "py-2" : "py-3 sm:py-4"
        }`}
    >
      <div className="mx-auto max-w-6xl px-3 sm:px-4">
        <div
          className={`flex items-center justify-between rounded-full border px-3.5 sm:px-5 py-2 backdrop-blur-md transition-all ${scrolled
            ? "border-gray-700/70 bg-gray-950/85 shadow-[0_10px_35px_rgba(0,0,0,0.6)]"
            : "border-gray-800/60 bg-gray-950/55"
            }`}
        >
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-xs font-bold text-white shadow">
              AP
            </span>
            <span className="text-sm font-bold text-white sm:inline">Ayushi Patel</span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-gray-300 transition hover:bg-blue-500/15 hover:text-blue-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-1.5 text-xs font-semibold text-white shadow transition hover:from-blue-600 hover:to-purple-600"
            >
              Hire Me <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="grid h-9 w-9 place-items-center rounded-full border border-gray-700/70 bg-gray-900/70 text-gray-200 transition hover:border-blue-400/50 hover:text-white lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mt-2 grid grid-cols-2 gap-1.5 rounded-2xl border border-gray-700/70 bg-gray-950/95 p-3 backdrop-blur-xl shadow-2xl lg:hidden"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[40px] items-center rounded-xl px-3 py-2 text-xs font-medium text-gray-200 transition hover:bg-blue-500/15 hover:text-blue-300"
                >
                  {item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const [downloadingResume, setDownloadingResume] = useState(false);

  const handleDownloadResume = async () => {
    if (downloadingResume) return;
    setDownloadingResume(true);
    try {
      const [{ pdf }, { ResumeDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./ResumePDF"),
      ]);
      const blob = await pdf(<ResumeDocument />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Ayushi_Patel_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("Failed to generate resume PDF:", err);
    } finally {
      setDownloadingResume(false);
    }
  };

  const heroName = profile.name.toUpperCase();

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-[calc(100dvh-1rem)] sm:min-h-[100dvh] flex-col items-center justify-center px-3 sm:px-4 pt-20 pb-8 sm:pt-28 sm:pb-16 text-center"
    >
      <div className="mx-auto w-full max-w-4xl">
        {/* Letter-by-letter Animated Gradient Title (grouped by word so words don't break mid-word on narrow mobile) */}
        <h1 className="mb-3 sm:mb-4 flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-5 text-3xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-none select-none">
          {heroName.split(" ").map((word, wordIdx) => (
            <span key={wordIdx} className="inline-flex whitespace-nowrap">
              {word.split("").map((char, charIdx) => (
                <motion.span
                  key={charIdx}
                  whileHover={{ y: -6, scale: 1.08 }}
                  className="inline-block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent transition-transform cursor-default"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>

        {/* Welcome Line */}
        <h2 className="mb-2.5 sm:mb-6 text-lg font-bold text-white sm:text-4xl md:text-5xl">
          Welcome to My Portfolio
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mb-6 sm:mb-12 max-w-2xl sm:max-w-3xl text-xs sm:text-2xl text-gray-300 px-1 leading-relaxed">
          {profile.tagline}
        </p>

        {/* 3 Floating Circular Icon Orbs */}
        <div className="mb-6 sm:mb-10 flex items-center justify-center gap-3.5 sm:gap-8">
          {[
            { Icon: Brain, label: "AI & ML", delay: 0 },
            { Icon: Cpu, label: "Deep Learning", delay: 0.45 },
            { Icon: Zap, label: "Autonomous Agents", delay: 0.9 },
          ].map(({ Icon, label, delay }) => (
            <motion.div
              key={label}
              title={label}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, delay, ease: "easeInOut" }}
              className="flex h-11 w-11 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-full border border-blue-400/30 bg-gradient-to-br from-blue-500/20 to-purple-500/20 shadow-[0_0_25px_rgba(59,130,246,0.2)] backdrop-blur-sm transition hover:border-blue-400/60"
            >
              <Icon className="h-5 w-5 sm:h-8 sm:w-8 text-blue-400" />
            </motion.div>
          ))}
        </div>

        {/* Role & Stack Line */}
        <div className="space-y-1.5 sm:space-y-3">
          <p className="text-xs sm:text-lg text-gray-400">
            AI & Machine Learning Engineer • Full Stack Developer
          </p>
          <p className="text-[11px] sm:text-sm font-medium text-blue-400 tracking-wide leading-relaxed">
            Building Intelligent Systems • Python • LLMs • RAG • Deep Learning • MERN
          </p>
        </div>

        {/* Clean Action Pills (Projects, Resume PDF, Connect) */}
        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <a
            href="#projects"
            className="inline-flex min-h-[36px] sm:min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-1.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition hover:from-blue-600 hover:to-purple-600"
          >
            <span className="sm:hidden">Projects</span>
            <span className="hidden sm:inline">Featured Projects</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </a>
          <button
            type="button"
            onClick={handleDownloadResume}
            disabled={downloadingResume}
            className="inline-flex min-h-[36px] sm:min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-blue-400/30 bg-gray-900/60 px-4 py-1.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-medium text-blue-300 backdrop-blur-sm transition hover:border-blue-400/60 hover:bg-gray-900/90 disabled:opacity-60 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />{" "}
            {downloadingResume ? "Generating..." : "Resume PDF"}
          </button>
          <a
            href="#contact"
            className="inline-flex min-h-[36px] sm:min-h-[44px] items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-gray-700/60 bg-gray-900/50 px-4 py-1.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-medium text-gray-300 backdrop-blur-sm transition hover:border-purple-400/50 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="sm:hidden">Connect</span>
            <span className="hidden sm:inline">Let&apos;s Connect</span>
          </a>
        </div>

        {/* Minimal Quick Section Links */}
        {/* <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs text-gray-500">
          {[
            { id: "about", label: "About" },
            { id: "skills", label: "Skills" },
            { id: "experience", label: "Experience" },
            { id: "projects", label: "Projects" },
            { id: "education", label: "Education" },
            { id: "certificates", label: "Certifications" },
            { id: "contact", label: "Contact" },
          ].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="px-1.5 py-1 transition-colors hover:text-blue-400"
            >
              {link.label}
            </a>
          ))}
        </div> */}
      </div>
    </section>
  );
}

/* ---------- Section Heading Wrapper ---------- */
function FigmaSection({
  id,
  title,
  gradient,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  gradient: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative z-10 scroll-mt-16 sm:scroll-mt-20 py-10 sm:py-24 px-3 sm:px-4"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-6 sm:mb-12 text-center"
        >
          <h2
            className={`text-2xl sm:text-4xl md:text-5xl font-bold mb-2 sm:mb-4 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mx-auto max-w-2xl text-xs sm:text-lg text-gray-400">{subtitle}</p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}

/* ---------- About Me ---------- */
function About() {
  return (
    <FigmaSection id="about" title="About Me" gradient="from-blue-400 to-purple-400">
      <div className="grid grid-cols-1 items-center gap-6 md:gap-12 md:grid-cols-2">
        {/* Left Column: Circular Avatar + Tilted Orbital Dashed Ring */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative flex items-center justify-center py-3 sm:py-6 overflow-hidden sm:overflow-visible"
        >
          {/* Tilted Dashed Orbital Ring */}
          <div className="pointer-events-none absolute h-[135px] w-[195px] sm:h-[260px] sm:w-[400px] rounded-[100%] border border-dashed border-blue-400/30 -rotate-[28deg]" />
          <div className="pointer-events-none absolute h-[125px] w-[180px] sm:h-[240px] sm:w-[370px] rounded-[100%] border border-purple-400/15 rotate-[22deg]" />

          {/* Circular Profile Photo Container */}
          <div className="relative h-40 w-40 sm:h-80 sm:w-80 mx-auto rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-2 border-blue-400/30 p-2 sm:p-4 flex items-center justify-center overflow-hidden shadow-[0_0_50px_rgba(59,130,246,0.2)]">
            <img
              src={profileImg}
              alt={profile.name}
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </motion.div>

        {/* Right Column: Bio, Highlights & Quote Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h3 className="mb-3 sm:mb-6 text-base sm:text-2xl font-bold text-white">
            AI & ML Engineer passionate about building intelligent systems
          </h3>

          <div className="space-y-3 sm:space-y-4 text-xs sm:text-lg leading-relaxed text-gray-300">
            <p>
              I&apos;m a <span className="font-semibold text-white">B.Sc. (CA & IT) graduate</span>{" "}
              from Gujarat University, currently pursuing my{" "}
              <span className="font-semibold text-white">M.Sc. in AI & Machine Learning</span>. My
              work bridges machine learning research, LLM applications, and shipping polished
              full-stack products.
            </p>
            <p>
              I&apos;m passionate about using AI, RAG architectures, and autonomous agents to solve
              real-world problems while crafting clean, responsive interfaces and scalable backends.
            </p>
            <p>
              I&apos;m currently working as an AI/ML Intern at <span className="font-semibold text-white">BrainyBeam Info Tech</span>, where I enjoy exploring new technologies, developing practical projects, and continuously improving my technical skills. My goal is to build innovative AI solutions that make a meaningful impact.
            </p>
          </div>

          {/* 3 Inline Highlights */}
          <div className="my-4 sm:my-6 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-6 text-xs sm:text-sm text-gray-400">
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <Code2 className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400" />
              <span>Fluent in algorithms</span>
            </span>
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <Coffee className="h-4 w-4 sm:h-5 sm:w-5 text-purple-400" />
              <span>Powered by caffeine</span>
            </span>
            <span className="inline-flex items-center gap-1.5 sm:gap-2">
              <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-pink-400" />
              <span>Passionate about AI</span>
            </span>
          </div>

          {/* Quote Callout Box */}
          <div className="rounded-lg border border-blue-400/20 bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-3.5 sm:p-6">
            <p className="italic text-blue-300 text-xs sm:text-base">
              &ldquo;Engineering the future with AI, one neural network at a time.&rdquo;
            </p>
          </div>

          {/* Compact Location & Status Tags */}
          <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2 text-[11px] sm:text-xs text-gray-400">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-700/60 bg-gray-900/50 px-2.5 sm:px-3 py-1">
              <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-blue-400" /> {profile.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-700/60 bg-gray-900/50 px-2.5 sm:px-3 py-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {profile.status}
            </span>
          </div>
        </motion.div>
      </div>
    </FigmaSection>
  );
}

/* ---------- Featured Projects (Figma 3-Col Gallery + Live Website Support) ---------- */
function getProjectIcon(p: Project) {
  const t = p.title.toLowerCase();
  if (t.includes("trip") || t.includes("ai")) return Sparkles;
  if (t.includes("chat") || t.includes("bot")) return Bot;
  if (t.includes("cancer") || t.includes("mushroom")) return Brain;
  if (t.includes("movie")) return Layers;
  if (t.includes("car")) return Globe;
  return Code2;
}

function ProjectCard({ p, index, onOpen }: { p: Project; index: number; onOpen: () => void }) {
  const Icon = getProjectIcon(p);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: Math.min(index * 0.06, 0.3), duration: 0.45 }}
      className="group relative flex flex-col justify-between gap-2.5 sm:gap-5 overflow-hidden rounded-xl border border-gray-700/50 bg-gray-900/50 p-2.5 sm:p-6 backdrop-blur-sm transition-all duration-300 hover:border-blue-400/50"
    >
      <div>
        {/* Card Header: Circular Icon Badge + Ghost External & Github Links */}
        <div className="mb-2.5 sm:mb-4 flex items-center justify-between gap-1">
          <div
            className={`flex h-8 w-8 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${p.accent} text-white shadow-lg`}
          >
            <Icon className="h-4 w-4 sm:h-6 sm:w-6" />
          </div>

          <div className="flex items-center gap-0.5 sm:gap-1">
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noreferrer"
                title={`Visit ${p.title} Live Website`}
                className="inline-flex h-6 sm:h-8 items-center gap-1 rounded-md px-1.5 sm:px-2.5 text-[10px] sm:text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500/15 hover:text-emerald-300"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                <span className="hidden min-[380px]:inline">Live</span>
                <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              </a>
            )}
            {p.repo && (
              <a
                href={p.repo}
                target="_blank"
                rel="noreferrer"
                title="GitHub Repository"
                className="inline-flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-md text-gray-400 transition hover:bg-gray-800 hover:text-blue-400"
              >
                <Github className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </a>
            )}
          </div>
        </div>

        {/* Preview Image Thumbnail */}
        <div className="mb-2.5 sm:mb-4 aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-lg border border-gray-700/50 bg-black/40 relative">
          {p.demo ? (
            <a
              href={p.demo}
              target="_blank"
              rel="noreferrer"
              className="group/img relative block h-full w-full overflow-hidden"
              title={`Open ${p.title} Live Website`}
            >
              {p.image ? (
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-105"
                />
              ) : (
                <div
                  className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${p.accent} p-2 text-center text-xs sm:text-base text-white font-bold`}
                >
                  {p.title}
                </div>
              )}
              <span className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-black/75 px-1.5 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-emerald-400 backdrop-blur-md">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                LIVE
              </span>
              <div className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover/img:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-[10px] sm:text-xs font-semibold text-white shadow-lg">
                  <Globe className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> Live{" "}
                  <ExternalLink className="h-3 w-3" />
                </span>
              </div>
            </a>
          ) : p.image ? (
            <button onClick={onOpen} className="block h-full w-full cursor-pointer text-left">
              <img
                src={p.image}
                alt={p.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${p.accent} p-2 text-center text-xs sm:text-base text-white font-bold`}
            >
              {p.title}
            </div>
          )}
        </div>

        {/* Title & Description */}
        <h4
          onClick={onOpen}
          className="mb-1 sm:mb-2 cursor-pointer text-xs sm:text-lg font-bold text-white transition-colors duration-300 group-hover:text-blue-400 line-clamp-1 sm:line-clamp-none"
        >
          {p.title}
        </h4>
        <p className="mb-2.5 sm:mb-4 text-[11px] sm:text-sm leading-snug sm:leading-relaxed text-gray-400 line-clamp-2 sm:line-clamp-3">
          {p.short || p.full}
        </p>

        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1 sm:gap-2">
          {p.tech.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-full border border-blue-400/30 bg-blue-500/20 px-1.5 sm:px-3 py-0.5 sm:py-1 text-[9px] sm:text-xs font-medium text-blue-300"
            >
              {t}
            </span>
          ))}
          {p.tech.length > 3 && (
            <span className="sm:hidden rounded-full border border-blue-400/20 bg-blue-500/10 px-1.5 py-0.5 text-[9px] text-blue-300">
              +{p.tech.length - 3}
            </span>
          )}
          {p.tech.slice(3).map((t) => (
            <span
              key={t}
              className="hidden sm:inline-block rounded-full border border-blue-400/30 bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 border-t border-gray-700/50 pt-2 sm:pt-4">
        <button
          onClick={onOpen}
          className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-medium text-gray-300 transition hover:text-blue-400 cursor-pointer"
        >
          Details <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
        </button>

        {p.demo ? (
          <a
            href={p.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-2 sm:px-3.5 py-0.5 sm:py-1.5 text-[10px] sm:text-xs font-semibold text-white shadow-md shadow-emerald-500/20 transition hover:scale-[1.03]"
          >
            <Globe className="h-2.5 w-2.5 sm:h-3.5 sm:w-3.5" /> Live{" "}
            <ExternalLink className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
          </a>
        ) : (
          <span className="text-[10px] sm:text-[11px] text-gray-500 font-medium">{p.category}</span>
        )}
      </div>
    </motion.div>
  );
}

function ProjectModal({ p, onClose }: { p: Project | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {p && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-700/60 bg-gray-900/95 p-5 sm:p-8 backdrop-blur-xl shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-gray-700 bg-gray-800/80 text-gray-300 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            {p.image ? (
              <div className="mb-5 sm:mb-6 flex h-44 sm:h-60 w-full overflow-hidden rounded-xl border border-gray-700/60">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
              </div>
            ) : (
              <div
                className={`mb-6 flex h-44 items-center justify-center rounded-xl border border-gray-700/60 bg-gradient-to-br ${p.accent}`}
              >
                <span className="text-4xl font-bold text-white/90">{p.title}</span>
              </div>
            )}
            <span className="rounded-full border border-blue-400/30 bg-blue-500/20 px-3 py-0.5 text-xs font-medium text-blue-300">
              {p.category}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-white">{p.title}</h3>
            <p className="mt-3 text-gray-300 leading-relaxed">{p.full}</p>
            <h4 className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Key Features
            </h4>
            <ul className="grid gap-2 text-sm text-gray-300 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <h4 className="mt-6 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-blue-400/30 bg-blue-500/20 px-3 py-1 text-xs text-blue-300"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-gray-700/50 pt-5">
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gray-600 bg-gray-800/70 px-4 py-2 text-sm text-gray-200 hover:border-blue-400/50 hover:text-white"
                >
                  <Github className="h-4 w-4" /> Repository
                </a>
              )}
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:scale-[1.03]"
                >
                  <Globe className="h-4 w-4" /> Live Website <ExternalLink className="h-4 w-4" />
                </a>
              )}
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
  const [q, setQ] = useState<string>("");
  const cats = ["All", "AI/ML", "Full Stack", "Web"];

  const list = items.filter((p) => {
    const matchesCat = filter === "All" || p.category === filter;
    const matchesSearch =
      p.title.toLowerCase().includes(q.toLowerCase()) ||
      p.short.toLowerCase().includes(q.toLowerCase()) ||
      p.tech.some((t) => t.toLowerCase().includes(q.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <FigmaSection
      id="projects"
      title="Featured Projects"
      gradient="from-purple-400 to-pink-400"
      subtitle="Interactive gallery showcasing AI/ML & full-stack projects built for real-world impact"
    >
      {/* Search & Filter */}
      <div className="mb-5 sm:mb-8 flex flex-col gap-2.5 sm:gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search projects or tech..."
            className="w-full rounded-full border border-gray-700/60 bg-gray-900/50 py-2 sm:py-2.5 pl-10 pr-4 text-base sm:text-sm text-white placeholder:text-gray-400 outline-none backdrop-blur-sm focus:border-blue-400"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-3 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-xs font-medium transition cursor-pointer ${filter === c
                ? "border-blue-400/60 bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                : "border-gray-700/60 bg-gray-900/50 text-gray-400 hover:border-blue-400/40 hover:text-white"
                }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Col Mobile / 3-Col Desktop Figma Card Grid */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-3">
        {list.map((p, index) => (
          <ProjectCard key={p.slug} p={p} index={index} onOpen={() => setActive(p)} />
        ))}
      </div>

      {list.length === 0 && (
        <div className="py-12 text-center text-sm text-gray-400">
          No projects found matching your search.
        </div>
      )}

      <ProjectModal p={active} onClose={() => setActive(null)} />
    </FigmaSection>
  );
}

/* ---------- Experience & Education Timelines ---------- */
type TimelineEntry = {
  title: string;
  org: string;
  period?: string;
  subtitle?: string;
  points?: string[];
  tags?: string[];
  icon: typeof Brain;
  accent?: "blue" | "purple";
};

function TimelineBoard({ items }: { items: TimelineEntry[] }) {
  return (
    <div className="relative mx-auto max-w-5xl">
      {/* Vertical Gradient Line */}
      <div className="absolute left-3 sm:left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 md:left-1/2 md:-translate-x-1/2" />

      <div className="space-y-5 sm:space-y-10">
        {items.map((item, i) => {
          const Icon = item.icon;
          const isRight = i % 2 === 1;
          const isPurple = item.accent === "purple";

          return (
            <motion.div
              key={`${item.title}-${item.org}-${i}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
              className={`relative flex flex-col md:flex-row ${isRight ? "md:justify-end" : "md:justify-start"
                }`}
            >
              {/* Glowing Node Dot */}
              <div
                className={`absolute left-3 sm:left-4 top-5 sm:top-6 z-10 h-3 w-3 sm:h-4 sm:w-4 -translate-x-1/2 rounded-full border-2 bg-gray-900 md:left-1/2 ${isPurple
                  ? "border-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.8)]"
                  : "border-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.8)]"
                  }`}
              />

              {/* Card */}
              <div
                className={`ml-7 sm:ml-10 md:ml-0 md:w-[calc(50%-2rem)] rounded-lg border border-gray-700/50 bg-gray-900/80 p-3.5 sm:p-6 backdrop-blur-sm transition-all duration-300 ${isPurple ? "hover:border-purple-400/50" : "hover:border-blue-400/50"
                  }`}
              >
                <div className="mb-2 sm:mb-3 flex items-start sm:items-center gap-2.5 sm:gap-3">
                  <div
                    className={`flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border ${isPurple
                      ? "border-purple-400/30 bg-purple-500/20 text-purple-400"
                      : "border-blue-400/30 bg-blue-500/20 text-blue-400"
                      }`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-lg font-bold text-white break-words leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[11px] sm:text-sm font-medium text-blue-400 break-words">
                      {item.org}
                    </p>
                  </div>
                </div>

                {item.period && (
                  <p className="mb-2 sm:mb-3 text-[11px] sm:text-sm font-medium text-purple-300">
                    {item.period}
                  </p>
                )}

                {item.subtitle && (
                  <p className="mb-2 sm:mb-3 text-[11px] sm:text-sm text-gray-300 leading-relaxed">
                    {item.subtitle}
                  </p>
                )}

                {item.points && item.points.length > 0 && (
                  <ul className="space-y-1 sm:space-y-2 text-[11px] sm:text-sm text-gray-300">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-1.5 sm:gap-2">
                        <span className="mt-1.5 h-1 w-1 sm:h-1.5 sm:w-1.5 shrink-0 rounded-full bg-purple-400" />
                        <span className="break-words">{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.tags && item.tags.length > 0 && (
                  <div className="mt-3 sm:mt-4 flex flex-wrap gap-1 sm:gap-2 border-t border-gray-700/50 pt-2.5 sm:pt-3.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-purple-400/30 bg-purple-500/20 px-2 sm:px-3 py-0.5 text-[10px] sm:text-xs text-purple-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function ExperienceTimeline() {
  const items: TimelineEntry[] = experience.map((e, i) => ({
    title: e.role,
    org: e.org,
    period: e.period || undefined,
    points: e.points,
    tags: (e as { tags?: string[] }).tags,
    icon: i === 0 ? Brain : Code2,
    accent: "blue",
  }));

  return (
    <FigmaSection
      id="experience"
      title="Experience Timeline"
      gradient="from-green-400 to-blue-400"
      subtitle="My journey in AI/ML engineering and web development"
    >
      <TimelineBoard items={items} />
    </FigmaSection>
  );
}

function EducationTimeline() {
  const items: TimelineEntry[] = [...education].reverse().map((edu) => ({
    title: edu.degree,
    org: edu.school,
    period: `${edu.period} • ${edu.status}`,
    subtitle: edu.field,
    tags: edu.coursework,
    icon: GraduationCap,
    accent: "purple",
  }));

  return (
    <FigmaSection
      id="education"
      title="Education Timeline"
      gradient="from-blue-400 via-purple-400 to-pink-400"
      subtitle="My academic foundation in computer science, IT, and artificial intelligence"
    >
      <TimelineBoard items={items} />
    </FigmaSection>
  );
}

/* ---------- Tech Stack (Minimal 7-Category Grid) ---------- */
function getDomainIcon(id: string) {
  switch (id) {
    case "programming-foundations":
      return Terminal;
    case "data-analysis-engineering":
      return Database;
    case "machine-learning":
      return Brain;
    case "deep-learning":
      return Zap;
    case "generative-ai-llm":
      return Sparkles;
    case "agentic-ai-agents":
      return Bot;
    case "mlops-cloud-deployment":
      return Rocket;
    default:
      return Cpu;
  }
}

function Skills() {
  return (
    <FigmaSection
      id="skills"
      title="Skills & Tech Stack"
      gradient="from-pink-400 to-purple-400"
      subtitle="Focused core stack across software, machine learning, deep learning, generative AI & MLOps"
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
        {skillCategories.map((cat, idx) => {
          const Icon = getDomainIcon(cat.id);
          const isLastOdd = skillCategories.length % 2 === 1 && idx === skillCategories.length - 1;

          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.25) }}
              className={`rounded-xl border border-gray-700/50 bg-gray-900/50 p-3 sm:p-6 backdrop-blur-sm transition-all duration-300 hover:border-purple-400/50 ${isLastOdd ? "col-span-2 mx-auto w-full md:max-w-2xl" : ""
                }`}
            >
              <div className="mb-2.5 sm:mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2">
                <div className="flex items-start sm:items-center gap-2 sm:gap-2.5 min-w-0">
                  <span className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg border border-purple-400/30 bg-purple-500/15 text-purple-300">
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] sm:text-[11px] font-mono text-gray-400">
                      {cat.number}
                    </span>
                    <h3 className="text-xs sm:text-lg font-bold text-white leading-tight sm:leading-snug break-words">
                      {cat.category}
                    </h3>
                  </div>
                </div>

                {cat.currentlyLearning && (
                  <span className="self-start sm:self-auto shrink-0 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-emerald-300">
                    Currently Learning
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-1 sm:gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-full border border-purple-400/25 bg-purple-500/10 px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium text-purple-200 transition-colors hover:border-purple-400/60 hover:text-white"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </FigmaSection>
  );
}

/* ---------- Certificates ---------- */
type CertificateItem = {
  title: string;
  issuer: string;
  year: string;
  category: string;
  image?: string;
  result?: string;
};

function Certificates({ items }: { items: CertificateItem[] }) {
  const [selectedCert, setSelectedCert] = useState<{ title: string; image?: string } | null>(null);

  return (
    <FigmaSection
      id="certificates"
      title="Certifications"
      gradient="from-blue-400 to-purple-400"
      subtitle="Verified credentials in AI, Machine Learning, Data Analytics, and Computer Science"
    >
      <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:grid-cols-3">
        {items.map((c, i) => {
          const ext = c.image?.split(".").pop() || "png";
          return (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group flex flex-col justify-between rounded-xl border border-gray-700/50 bg-gray-900/50 p-2.5 sm:p-6 backdrop-blur-sm transition-all duration-300 hover:border-blue-400/50"
            >
              <div>
                <div className="mb-2.5 sm:mb-4 aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-lg border border-gray-700/50 bg-black/40 flex items-center justify-center">
                  {c.image ? (
                    <img
                      src={c.image}
                      alt={c.title}
                      onClick={() => setSelectedCert(c)}
                      className="h-full w-full object-contain p-1 cursor-pointer transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1.5 sm:gap-2 text-blue-400">
                      <Award className="h-7 w-7 sm:h-10 sm:w-10" />
                      <span className="text-[10px] sm:text-xs font-medium text-gray-400 text-center px-1">
                        Academic Distinction
                      </span>
                    </div>
                  )}
                </div>

                <div className="mb-1.5 sm:mb-2 flex items-center justify-between gap-1">
                  <span className="rounded-full border border-blue-400/30 bg-blue-500/20 px-1.5 sm:px-2.5 py-0.5 text-[9px] sm:text-[11px] font-medium text-blue-300">
                    {c.category}
                  </span>
                  <span className="text-[10px] sm:text-xs font-medium text-purple-300">
                    {c.year}
                  </span>
                </div>

                <h3 className="text-xs sm:text-base font-bold text-white group-hover:text-blue-400 transition-colors break-words line-clamp-2">
                  {c.title}
                </h3>
                <p className="mt-0.5 sm:mt-1 text-[10px] sm:text-sm text-gray-400 truncate">
                  {c.issuer}
                </p>
                {c.result && (
                  <p className="mt-1 text-[10px] sm:text-xs font-medium text-emerald-400 truncate">
                    {c.result}
                  </p>
                )}
              </div>

              <div className="mt-2.5 sm:mt-5 flex items-center gap-1.5 sm:gap-2 border-t border-gray-700/50 pt-2.5 sm:pt-4">
                {c.image ? (
                  <>
                    <button
                      onClick={() => setSelectedCert(c)}
                      className="flex-1 min-h-[32px] sm:min-h-[40px] inline-flex items-center justify-center gap-1 sm:gap-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 py-1.5 sm:py-2 text-[10px] sm:text-xs font-medium text-white hover:from-blue-600 hover:to-purple-600 transition cursor-pointer"
                    >
                      <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> View
                    </button>
                    <a
                      href={c.image}
                      download={`${c.title.replace(/\s+/g, "_")}.${ext}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Download ${c.title}`}
                      className="min-h-[32px] sm:min-h-[40px] inline-flex items-center justify-center gap-1 rounded-full border border-gray-600 bg-gray-800/60 px-2.5 sm:px-4 py-1.5 sm:py-2 text-xs font-medium text-gray-300 hover:border-blue-400/50 hover:text-white transition"
                    >
                      <Download className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    </a>
                  </>
                ) : (
                  <div className="inline-flex items-center gap-1 text-[10px] sm:text-xs text-emerald-400 font-medium">
                    <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" /> Verified
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Certificate Lightbox */}
      <AnimatePresence>
        {selectedCert && selectedCert.image && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center p-3 sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedCert(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              className="relative max-h-[90dvh] w-full max-w-4xl overflow-hidden rounded-2xl border border-gray-700 bg-gray-900 p-2 sm:p-3 shadow-2xl"
            >
              <button
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-4 top-4 sm:right-5 sm:top-5 z-10 grid h-9 w-9 place-items-center rounded-full border border-gray-700 bg-gray-800/90 text-white hover:bg-gray-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="h-auto max-h-[82dvh] w-full rounded-xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </FigmaSection>
  );
}

/* ---------- GitHub Section ---------- */
type GhUser = {
  name: string;
  login: string;
  avatar_url: string;
  bio: string;
  followers: number;
  following: number;
  public_repos: number;
  html_url: string;
};
type GhRepo = {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
};

function GitHubSection() {
  const [user, setUser] = useState<GhUser | null>(null);
  const [repos, setRepos] = useState<GhRepo[]>([]);

  useEffect(() => {
    fetch(`https://api.github.com/users/${profile.githubUser}`)
      .then((r) => r.json())
      .then(setUser)
      .catch(() => { });
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=6`)
      .then((r) => r.json())
      .then((d) => Array.isArray(d) && setRepos(d))
      .catch(() => { });
  }, []);

  return (
    <FigmaSection
      id="github"
      title="Open Source & GitHub"
      gradient="from-purple-400 to-blue-400"
      subtitle="Recent repositories and live coding activity"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-xl border border-gray-700/50 bg-gray-900/50 p-4 sm:p-6 backdrop-blur-sm hover:border-blue-400/50 transition-all duration-300"
        >
          {user ? (
            <>
              <div className="flex items-center gap-3.5 sm:gap-4">
                <img
                  src={user.avatar_url}
                  alt={user.login}
                  className="h-14 w-14 sm:h-16 sm:w-16 shrink-0 rounded-full border-2 border-blue-400/30"
                />
                <div className="min-w-0">
                  <div className="font-bold text-white truncate">{user.name || user.login}</div>
                  <div className="text-sm text-blue-400 truncate">@{user.login}</div>
                </div>
              </div>
              {user.bio && <p className="mt-4 text-sm text-gray-300">{user.bio}</p>}
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                {[
                  { l: "Repos", v: user.public_repos },
                  { l: "Followers", v: user.followers },
                  { l: "Following", v: user.following },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="rounded-lg border border-gray-700/50 bg-gray-800/40 p-2.5 sm:p-3"
                  >
                    <div className="text-xl sm:text-2xl font-bold text-white">{s.v}</div>
                    <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-gray-400">
                      {s.l}
                    </div>
                  </div>
                ))}
              </div>
              <a
                href={user.html_url}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300 hover:bg-blue-500/20 transition"
              >
                <Github className="h-4 w-4" /> View GitHub Profile
              </a>
            </>
          ) : (
            <div className="h-56 animate-pulse rounded-lg bg-gray-800/50" />
          )}
        </motion.div>

        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          {(repos.length ? repos : Array.from({ length: 6 })).map((r, i) => (
            <motion.a
              key={i}
              href={(r as GhRepo)?.html_url ?? profile.github}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group min-w-0 rounded-xl border border-gray-700/50 bg-gray-900/50 p-3 sm:p-5 backdrop-blur-sm transition-all duration-300 hover:border-blue-400/50"
            >
              {r ? (
                <>
                  <div className="mb-1.5 sm:mb-2 flex items-center justify-between gap-1.5">
                    <div className="min-w-0 truncate text-xs sm:text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                      {(r as GhRepo).name}
                    </div>
                    <ExternalLink className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-gray-400 group-hover:text-blue-400" />
                  </div>
                  <p className="line-clamp-2 min-h-[2rem] sm:min-h-[2.5rem] text-[11px] sm:text-sm text-gray-400">
                    {(r as GhRepo).description || "No description provided."}
                  </p>
                  <div className="mt-2.5 sm:mt-4 flex flex-wrap items-center gap-2 sm:gap-4 text-[10px] sm:text-xs text-gray-400">
                    {(r as GhRepo).language && (
                      <span className="inline-flex items-center gap-1 text-blue-300">
                        <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-blue-400" />
                        {(r as GhRepo).language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-purple-400" />{" "}
                      {(r as GhRepo).stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-pink-400" />{" "}
                      {(r as GhRepo).forks_count}
                    </span>
                  </div>
                </>
              ) : (
                <div className="h-20 sm:h-24 animate-pulse rounded bg-gray-800/50" />
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </FigmaSection>
  );
}

/* ---------- Let's Connect & Footer (Exact Figma 2-Column Layout) ---------- */
function ContactAndFooter({ onOpenAssistant }: { onOpenAssistant: () => void }) {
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
        body: JSON.stringify(data),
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
    } catch {
      setStatus("error");
      setErrorMessage("Could not connect to server");
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-16 sm:scroll-mt-20 px-3 sm:px-4 pt-10 sm:pt-20 pb-10"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 sm:mb-12 text-center"
        >
          <h2 className="mb-2 sm:mb-4 text-2xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
            Let&apos;s Connect
          </h2>
          <p className="mx-auto max-w-2xl text-xs sm:text-lg text-gray-400">
            Ready to collaborate on the next big AI innovation? Let&apos;s build something amazing
            together.
          </p>
        </motion.div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 md:grid-cols-2 md:gap-12">
          {/* Left Column: Send a Message Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-xl border border-gray-700/50 bg-gray-900/80 p-4 sm:p-6 backdrop-blur-sm transition-all duration-300 hover:border-blue-400/50"
          >
            <div className="mb-4 sm:mb-5 flex items-center gap-2">
              <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400" />
              <h4 className="text-sm sm:text-base font-semibold text-white">Send a Message</h4>
            </div>

            <form onSubmit={submit} className="space-y-3 sm:space-y-4">
              <input
                required
                name="name"
                placeholder="Your Name"
                className="h-10 sm:h-11 w-full rounded-md border border-gray-600 bg-gray-800/50 px-3 text-base sm:text-sm text-white placeholder:text-gray-400 outline-none transition focus:border-blue-400"
              />
              <input
                required
                type="email"
                name="email"
                placeholder="Your Email"
                className="h-10 sm:h-11 w-full rounded-md border border-gray-600 bg-gray-800/50 px-3 text-base sm:text-sm text-white placeholder:text-gray-400 outline-none transition focus:border-blue-400"
              />
              <input
                name="subject"
                placeholder="Subject (Optional)"
                className="h-10 sm:h-11 w-full rounded-md border border-gray-600 bg-gray-800/50 px-3 text-base sm:text-sm text-white placeholder:text-gray-400 outline-none transition focus:border-blue-400"
              />
              <textarea
                required
                name="message"
                rows={3}
                placeholder="Your Message"
                className="w-full resize-none rounded-md border border-gray-600 bg-gray-800/50 p-3 text-base sm:text-sm text-white placeholder:text-gray-400 outline-none transition focus:border-blue-400"
              />
              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="inline-flex h-10 sm:h-11 w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-blue-500 to-purple-500 text-xs sm:text-sm font-medium text-white transition hover:from-blue-600 hover:to-purple-600 disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {status === "loading"
                  ? "Launching..."
                  : status === "success"
                    ? "Message Launched!"
                    : "Launch Message"}
              </button>

              {status === "success" && (
                <p className="text-xs sm:text-sm text-emerald-400">
                  Your message was sent successfully. I&apos;ll get back to you soon!
                </p>
              )}
              {status === "error" && (
                <p className="text-xs sm:text-sm text-rose-400">{errorMessage}</p>
              )}
            </form>
          </motion.div>

          {/* Right Column: AI Bot Orb + Connect With Me Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center w-full"
          >
            {/* Floating Robot Orb */}
            <motion.button
              type="button"
              onClick={onOpenAssistant}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              title="Click to open Ayushi AI Assistant"
              className="flex h-20 w-20 sm:h-36 sm:w-36 items-center justify-center rounded-full border-2 border-blue-400/30 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-4xl sm:text-6xl shadow-[0_0_40px_rgba(59,130,246,0.2)] transition hover:border-blue-400/60 cursor-pointer"
            >
              🤖
            </motion.button>
            <p className="mt-3 mb-5 sm:mt-4 sm:mb-8 text-center text-xs sm:text-lg text-gray-300">
              Ready to process your ideas into reality!
            </p>

            {/* Connect With Me (2-Col on Mobile, Stacked on Desktop) */}
            <h3 className="mb-3 sm:mb-4 text-center text-sm sm:text-lg font-bold text-white">
              Connect With Me
            </h3>
            <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-1 sm:gap-3">
              {[
                {
                  icon: Mail,
                  label: profile.email,
                  shortLabel: "Email",
                  href: `https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`,
                  colorClass: "bg-pink-500/20 text-pink-400 border-pink-400/30",
                },
                {
                  icon: Phone,
                  label: profile.phone,
                  shortLabel: "Call",
                  href: `tel:${profile.phone}`,
                  colorClass: "bg-emerald-500/20 text-emerald-400 border-emerald-400/30",
                },
                {
                  icon: Github,
                  label: "GitHub Profile",
                  shortLabel: "GitHub",
                  href: profile.github,
                  colorClass: "bg-gray-700/40 text-gray-200 border-gray-600/50",
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn Profile",
                  shortLabel: "LinkedIn",
                  href: profile.linkedin,
                  colorClass: "bg-blue-500/20 text-blue-400 border-blue-400/30",
                },
              ].map((item) => {
                const isNative = item.href.startsWith("tel:");
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(!isNative ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group flex min-w-0 items-center gap-2 sm:gap-4 rounded-lg border border-gray-700/50 bg-gray-900/50 p-2.5 sm:p-4 transition-all duration-300 hover:border-blue-400/50"
                  >
                    <div
                      className={`flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border ${item.colorClass}`}
                    >
                      <item.icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span className="min-w-0 flex-1 text-xs sm:text-sm font-medium text-gray-200 group-hover:text-blue-300 transition-colors truncate">
                      <span className="sm:hidden">{item.shortLabel}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                    </span>
                    <ExternalLink className="ml-auto hidden sm:block h-4 w-4 text-gray-500 group-hover:text-blue-400 shrink-0" />
                  </a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Footer matching Figma */}
        <footer className="mt-16 border-t border-gray-700/50 pt-8 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {profile.name}. Engineering the future with AI.
          </p>
          <a
            href="#top"
            className="mt-3 inline-flex items-center gap-1 text-xs text-gray-500 hover:text-blue-400 transition"
          >
            Back to top <ArrowUp className="h-3 w-3" />
          </a>
        </footer>
      </div>
    </section>
  );
}

/* ---------- Ayushi AI Console Modal ---------- */
function AyushiConsoleModal({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
}) {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "assistant"; text: string }>>([
    {
      role: "assistant",
      text: "👋 Hi! I'm Ayushi's AI Assistant. Ask me anything about her skills, ML projects, education, or contact details!",
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = (query?: string) => {
    const textToProcess = query || input;
    if (!textToProcess.trim()) return;

    const userMsg = textToProcess.trim();
    const newMessages = [...messages, { role: "user" as const, text: userMsg }];
    setMessages(newMessages);
    if (!query) setInput("");

    setTimeout(() => {
      const q = userMsg.toLowerCase();
      let response = "";

      if (q.includes("skill") || q.includes("technolog") || q.includes("stack")) {
        response =
          "⚡ Ayushi specializes in AI/ML, Generative AI, RAG, Agentic AI (LangChain, LangGraph, MCP), Python, PyTorch, Scikit-learn, FastAPI, Docker, and MERN Full Stack.";
      } else if (q.includes("project") || q.includes("work") || q.includes("car")) {
        response =
          "🚀 Ayushi built AI Trip Planner, Conversational NLP Chatbot, Breast Cancer Classifier, MERN Job Portal, Home Service System, and a Live Car Rental Website (https://car-rental-website-1-mnnp.onrender.com/).";
      } else if (q.includes("education") || q.includes("degree") || q.includes("college")) {
        response =
          "🎓 Ayushi completed her B.Sc (CA & IT) from Gujarat University with First Class Distinction, and is pursuing her M.Sc specializing in AI & Machine Learning.";
      } else if (
        q.includes("contact") ||
        q.includes("email") ||
        q.includes("phone") ||
        q.includes("hire")
      ) {
        response = `📬 Reach Ayushi at ${profile.email} or ${profile.phone}. She is open for Internship, Full-Time & Freelance opportunities!`;
      } else if (q.includes("certif")) {
        response =
          "📜 Ayushi holds verified certifications from Anthropic (Claude 101), IBM (AI Fundamentals), Deloitte, Tata, and Gujarat University.";
      } else if (q.includes("resume") || q.includes("cv")) {
        response =
          "📄 Click the 'Resume PDF' button in the Hero section at the top to download Ayushi's resume!";
      } else {
        response =
          "💡 Ayushi Patel is an AI & Machine Learning Engineer and Full-Stack Developer from Ahmedabad, Gujarat. Ask about her skills, projects, certifications, or contact info!";
      }

      setMessages((prev) => [...prev, { role: "assistant", text: response }]);
    }, 350);
  };

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 rounded-full border border-blue-400/40 bg-gray-900/90 px-3 py-2 sm:px-4 sm:py-3 text-xs font-semibold text-white backdrop-blur-xl shadow-[0_0_25px_rgba(59,130,246,0.25)] transition hover:border-blue-400 cursor-pointer"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-blue-500" />
        </span>
        <Terminal className="h-4 w-4 text-blue-400" />
        <span className="hidden sm:inline">Ask AI Assistant</span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center p-3 sm:p-4"
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative flex h-[82dvh] max-h-[520px] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-gray-700 bg-gray-900/95 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-gray-700/60 bg-gray-900 px-4 sm:px-6 py-3.5 sm:py-4">
                <div className="flex items-center gap-2.5">
                  <div className="grid h-8 w-8 place-items-center rounded-lg border border-blue-400/30 bg-blue-500/20 text-blue-400">
                    <Terminal className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="flex items-center gap-2 text-sm font-bold text-white">
                      Ayushi AI Console <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                    </h3>
                    <p className="text-[11px] text-gray-400">Interactive Portfolio Assistant</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="grid h-8 w-8 place-items-center rounded-full border border-gray-700 text-gray-400 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-5">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${m.role === "user"
                        ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium"
                        : "border border-gray-700 bg-gray-800/80 text-gray-200"
                        }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-gray-800 bg-gray-900/80 px-4 py-2.5">
                {["⚡ Top Skills", "🚀 Featured Projects", "🎓 Education", "📬 Contact"].map(
                  (chip) => (
                    <button
                      key={chip}
                      onClick={() => handleSend(chip)}
                      className="rounded-full border border-gray-700 bg-gray-800/70 px-3 py-1 text-[11px] text-gray-300 hover:border-blue-400/50 hover:text-white transition cursor-pointer"
                    >
                      {chip}
                    </button>
                  ),
                )}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2 border-t border-gray-700/60 bg-gray-900 p-3"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about skills, projects, contact info..."
                  className="flex-1 rounded-lg border border-gray-600 bg-gray-800/60 px-3.5 sm:px-4 py-2 text-base sm:text-xs text-white placeholder:text-gray-400 outline-none focus:border-blue-400"
                />
                <button
                  type="submit"
                  className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Page ---------- */
export default function Portfolio({
  initialProjects,
  initialCertificates,
}: {
  initialProjects?: Project[];
  initialCertificates?: CertificateItem[];
}) {
  const projectList = initialProjects || projects;
  const certList = initialCertificates || certificates;
  const [assistantOpen, setAssistantOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="dark relative min-h-screen overflow-x-hidden bg-black text-white">
      <Loader />
      <NeuralNetworkBackground />
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <ExperienceTimeline />
        <Projects items={projectList} />
        <EducationTimeline />
        <Certificates items={certList} />
        <GitHubSection />
        <ContactAndFooter onOpenAssistant={() => setAssistantOpen(true)} />
      </main>
      <AyushiConsoleModal isOpen={assistantOpen} setIsOpen={setAssistantOpen} />
    </div>
  );
}
