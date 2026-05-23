import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  Camera,
  Compass,
  ArrowUpRight,
  ArrowRight,
  X,
  Mail,
  Instagram,
  Clock,
  Menu,
  ChevronRight,
  Sparkles,
  Award
} from "lucide-react";
import { PROJECTS, EXHIBITIONS, EXPEDITIONS, Project } from "./data";
import SplitText from "./components/SplitText";
import ImageReveal from "./components/ImageReveal";

// Ensure GSAP plugins are registered
gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [currentTime, setCurrentTime] = useState<string>("");
  const [cursorHovered, setCursorHovered] = useState<"view" | "link" | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // References for scrollytelling timelines
  const mainRef = useRef<HTMLDivElement>(null);
  const horizontalPinRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);

  // Initialize smooth scrolling and couple with GSAP ScrollTrigger
  useEffect(() => {
    // Standard Lenis Smooth Scroll Configuration
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2, // Momentum on mobile devices
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Couple Lenis loop with GSAP ticker
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Initial ScrollTrigger update on mount
    ScrollTrigger.refresh();

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  // Sync internal digital clock with correct date metadata 
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utcString = now.toUTCString().replace("GMT", "UTC");
      setCurrentTime(utcString);
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  // Custom magnetic cursor tracking
  useEffect(() => {
    // Skip cursor on mobile/touch interfaces to ensure best touch experience
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;

    const cursor = document.querySelector(".custom-cursor") as HTMLElement;
    const ring = document.querySelector(".custom-cursor-ring") as HTMLElement;
    if (!cursor || !ring) return;

    // Use GSAP quickTo for ultra-smooth buttery lag-following effect
    const cursorX = gsap.quickTo(cursor, "left", { duration: 0.1, ease: "power3" });
    const cursorY = gsap.quickTo(cursor, "top", { duration: 0.1, ease: "power3" });
    const ringX = gsap.quickTo(ring, "left", { duration: 0.25, ease: "power3" });
    const ringY = gsap.quickTo(ring, "top", { duration: 0.25, ease: "power3" });

    const moveCursor = (e: MouseEvent) => {
      cursorX(e.clientX);
      cursorY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  // Horizontal Scrollytelling Section Trigger for Desktop layouts
  useEffect(() => {
    const track = horizontalTrackRef.current;
    const pinSection = horizontalPinRef.current;
    if (!track || !pinSection) return;

    // We only enable pin scrollytelling on desktop sizes (>= 768px)
    let ctx = gsap.context(() => {
      const isDesktop = window.innerWidth >= 768;
      if (!isDesktop) return;

      const trackScrollWidth = track.scrollWidth;
      const amountToScroll = trackScrollWidth - window.innerWidth;

      if (amountToScroll > 0) {
        gsap.to(track, {
          x: -amountToScroll,
          ease: "none",
          scrollTrigger: {
            trigger: pinSection,
            pin: true,
            scrub: 1, // sync with scrollbar
            start: "top top",
            end: () => `+=${amountToScroll}`,
            invalidateOnRefresh: true,
          }
        });
      }
    }, mainRef);

    return () => ctx.revert();
  }, []);

  // Audio focus feedback loop (subtle hum for cinematic presence if selected)
  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (!soundEnabled) {
      // Create cozy base analog wind/hum frequency
      const osc = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(60, audioContext.currentTime); // 60hz subtle ground hum
      gainNode.gain.setValueAtTime(0.015, audioContext.currentTime);
      osc.connect(gainNode);
      gainNode.connect(audioContext.destination);
      osc.start();
      
      // Stop oscillator shortly after to avoid persistent annoyance
      setTimeout(() => {
        try {
          osc.stop();
        } catch(e){}
      }, 4000);
    }
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div ref={mainRef} className="relative select-none text-text-light font-sans bg-bg-dark leading-relaxed">
      
      {/* Film grain noise overlay */}
      <div className="noise-overlay" />

      {/* Decorative Custom Pointer (Hidden on Mobile automatically via CSS/Media checks) */}
      <div className="hidden md:block custom-cursor" />
      <div className="hidden md:block custom-cursor-ring flex items-center justify-center">
        {cursorHovered === "view" && (
          <span className="text-[9px] font-mono tracking-widest text-gold-accent font-bold uppercase translate-y-[21px]">
            VIEW
          </span>
        )}
      </div>

      {/* High-End Float Header */}
      <nav className="fixed top-0 left-0 w-full z-40 bg-gradient-to-b from-bg-dark via-bg-dark/80 to-transparent backdrop-blur-[2px] border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center bg-bg-dark/80">
        <div 
          onClick={() => handleScrollTo("hero")}
          className="cursor-pointer font-cinzel text-sm md:text-base tracking-widest text-text-light flex items-center gap-2 hover:text-gold-accent transition-colors duration-300"
          onMouseEnter={() => setCursorHovered("link")}
          onMouseLeave={() => setCursorHovered(null)}
        >
          <span>ZEXAN</span>
          <span className="text-[10px] font-mono font-normal tracking-[0.2em] text-[#a3a3a3] block translate-y-0.5 ml-1">
            // AURA
          </span>
        </div>

        {/* Live System Spec Ticker (Monospace) */}
        <div className="hidden lg:flex items-center gap-6 font-mono text-[10px] text-slate-gray">
          <div className="flex items-center gap-2">
            <div className="indicator-dot" />
            <span className="tracking-widest">AVAILABLE FOR COMMISSIONS</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3 text-gold-accent" />
            <span>UTC Clock: {currentTime || "SYNCING..."}</span>
          </div>
          <div className="text-white/30">
            <span>STUDIO ARCHIVE V2.6</span>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="flex items-center gap-4">
          {/* Subtle Ambient trigger */}
          <button
            onClick={toggleSound}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 border border-white/10 rounded-full font-mono text-[10px] text-slate-gray uppercase hover:border-gold-accent hover:text-text-light transition-all duration-300"
            onMouseEnter={() => setCursorHovered("link")}
            onMouseLeave={() => setCursorHovered(null)}
            title="Calibrate cinematic frequency"
          >
            <Sparkles className={`w-3 ${soundEnabled ? "text-gold-accent animate-spin" : ""}`} />
            <span>{soundEnabled ? "Atmosphere ON" : "Calibrate hum"}</span>
          </button>

          {/* Core Menu */}
          <div className="hidden md:flex items-center gap-6 font-mono text-xs uppercase text-slate-gray">
            <button 
              onClick={() => handleScrollTo("projects")} 
              className="hover:text-gold-accent transition-colors duration-300 pointer-events-auto"
              onMouseEnter={() => setCursorHovered("link")}
              onMouseLeave={() => setCursorHovered(null)}
            >
              Projects
            </button>
            <button 
              onClick={() => handleScrollTo("expeditions")} 
              className="hover:text-gold-accent transition-colors duration-300 pointer-events-auto"
              onMouseEnter={() => setCursorHovered("link")}
              onMouseLeave={() => setCursorHovered(null)}
            >
              Expeditions
            </button>
            <button 
              onClick={() => handleScrollTo("exhibitions")} 
              className="hover:text-gold-accent transition-colors duration-300 pointer-events-auto"
              onMouseEnter={() => setCursorHovered("link")}
              onMouseLeave={() => setCursorHovered(null)}
            >
              Exhibitions
            </button>
            <button 
              onClick={() => handleScrollTo("philosophies")} 
              className="hover:text-gold-accent transition-colors duration-300 pointer-events-auto"
              onMouseEnter={() => setCursorHovered("link")}
              onMouseLeave={() => setCursorHovered(null)}
            >
              About
            </button>
            <button 
              onClick={() => handleScrollTo("contact")} 
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-gold-accent hover:border-gold-accent hover:text-bg-dark transition-all duration-500 font-mono text-[10px]"
              onMouseEnter={() => setCursorHovered("link")}
              onMouseLeave={() => setCursorHovered(null)}
            >
              Connect
            </button>
          </div>

          {/* Toggle for mobile navigation */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 text-text-light border border-white/10 hover:border-gold-accent rounded-full transition-colors"
          >
            <Menu className="w-5 h-5 text-text-light hover:text-gold-accent" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-bg-dark/95 backdrop-blur-xl flex flex-col justify-center px-8 space-y-8 animate-fade-in font-mono text-lg uppercase">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full border border-white/10 hover:border-gold-accent text-slate-gray hover:text-text-light"
          >
            <X className="w-6 h-6" />
          </button>
          <button 
            onClick={() => handleScrollTo("projects")} 
            className="text-left py-2 hover:text-gold-accent transition-colors flex justify-between items-center border-b border-white/5"
          >
            <span>Projects</span> <ChevronRight className="w-4 text-gold-accent" />
          </button>
          <button 
            onClick={() => handleScrollTo("expeditions")} 
            className="text-left py-2 hover:text-gold-accent transition-colors flex justify-between items-center border-b border-white/5"
          >
            <span>Expeditions</span> <ChevronRight className="w-4 text-gold-accent" />
          </button>
          <button 
            onClick={() => handleScrollTo("exhibitions")} 
            className="text-left py-2 hover:text-gold-accent transition-colors flex justify-between items-center border-b border-white/5"
          >
            <span>Exhibitions</span> <ChevronRight className="w-4 text-gold-accent" />
          </button>
          <button 
            onClick={() => handleScrollTo("philosophies")} 
            className="text-left py-2 hover:text-gold-accent transition-colors flex justify-between items-center border-b border-white/5"
          >
            <span>Philosophy / About</span> <ChevronRight className="w-4 text-gold-accent" />
          </button>
          <button 
            onClick={() => handleScrollTo("contact")} 
            className="text-left py-2 text-gold-accent transition-colors flex justify-between items-center border-b border-white/5"
          >
            <span>Let's Connect</span> <ArrowUpRight className="w-4" />
          </button>

          <div className="pt-24 text-[10px] text-slate-gray space-y-2">
            <p>ZEXAN // AURA PHOTOGRAPHY STUDIO © 2026</p>
            <p className="text-white/20">UTC Clock: {currentTime}</p>
          </div>
        </div>
      )}

      {/* Section 1: Editorial Hero Canopy */}
      <section id="hero" className="min-h-screen relative flex flex-col justify-end pt-32 pb-16 md:pb-24 px-6 md:px-12 w-full overflow-hidden bg-bg-dark">
        {/* Cinematic ambient blurred backgrounds */}
        <div className="ambient-glow top-[15%] left-[10%] animate-pulse" />
        <div className="ambient-glow bottom-[20%] right-[-10%]" />

        {/* Floating camera glyph accent */}
        <div className="absolute top-[25%] right-[10%] opacity-15 hover:opacity-100 transition-opacity duration-1000 hidden md:flex flex-col items-center gap-2 font-mono text-[9px] text-gold-accent tracking-widest">
          <Camera className="w-8 h-8 font-light" />
          <span>LEICA M11-P / HASSELBLAD EXIF LINKED</span>
        </div>

        {/* Display Hero Header */}
        <div className="max-w-[1200px] mx-auto w-full relative z-10 flex flex-col">
          <div className="font-mono text-xs text-gold-accent mb-4 md:mb-6 tracking-[0.4em] uppercase">
            <span>[ CURRENT SYMMETRY // ARCHIVE 2024 - 2026 ]</span>
          </div>

          <h1 className="font-cinzel text-[8vw] sm:text-[6.2vw] lg:text-[5vw] leading-[0.95] tracking-tight text-left mb-6 flex flex-col gap-2">
            <span className="text-white relative select-none">
              <SplitText text="CAPTURE THE MOMENT" stagger={0.05} useScrollTrigger={false} />
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-accent via-white/40 to-white relative">
              <SplitText text="SILENT MONOLITH" stagger={0.06} delay={0.2} useScrollTrigger={false} />
            </span>
          </h1>

          {/* Staggered double column with hero content & metadata */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mt-8 border-t border-white/10 pt-8">
            <div className="md:col-span-4 font-mono text-xs text-slate-gray flex flex-col gap-1.5 uppercase leading-relaxed">
              <span className="text-white/40">// COORDINATES & DISCIPLINE</span>
              <span>LENS: PRIME METRIC SENSORS</span>
              <span>FOCUS: FINE ART ARCHITECTURE // LANDSCAPE</span>
              <span>LOCATION: GLOBAL EXPEDITIONS</span>
            </div>

            <div className="md:col-span-5 text-sm font-light text-slate-gray max-w-sm">
              <p className="leading-relaxed">
                Documenting the fragile intersections of human architectural memory, deep coastal static, and brutal granite boundaries. Realized through analog frame structures and raw medium-format backends.
              </p>
            </div>

            <div className="md:col-span-3 flex justify-start md:justify-end">
              <button 
                onClick={() => handleScrollTo("projects")}
                className="group flex items-center gap-3 px-6 py-3 border border-gold-accent/40 rounded-full font-mono text-xs uppercase text-gold-accent hover:bg-gold-accent hover:text-bg-dark transition-all duration-500 hover:border-gold-accent"
                onMouseEnter={() => setCursorHovered("link")}
                onMouseLeave={() => setCursorHovered(null)}
              >
                <span>Enter Archives</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>

        {/* Tiny Hero Scroll Indicator floating margin */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-slate-gray text-[9px] font-mono tracking-[0.2em] animate-bounce">
          <span>SCROLL TO REVEAL</span>
          <div className="w-4 h-[1px] bg-slate-gray/50" />
        </div>
      </section>

      {/* Section 2: Portfolio Archives Grid with Absolute Masks */}
      <section id="projects" className="py-24 md:py-32 bg-bg-dark/40 max-w-[1300px] mx-auto px-6 md:px-12">
        
        {/* Section Heading with Custom Split text */}
        <div className="mb-20 md:mb-28 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-10">
          <div>
            <span className="font-mono text-xs text-gold-accent tracking-widest uppercase block mb-3">// ARCHIVE OF MONOLITHS</span>
            <h2 className="font-cinzel text-3xl sm:text-5xl md:text-6xl tracking-tight text-white leading-none">
              SELECTED IMAGES
            </h2>
          </div>
          <div className="font-mono text-[11px] text-slate-gray flex items-center gap-3 bg-white/[0.02] border border-white/5 px-4 py-2 rounded-full">
            <Camera className="w-3 text-gold-accent" />
            <span>CLICK ON PHOTOGRAPHS TO PARSE COMPLETE EXIF DATA</span>
          </div>
        </div>

        {/* Continuous Staggered Vertical List */}
        <div className="space-y-32 md:space-y-44">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start"
              >
                {/* Visual Image container with absolute mask reveal */}
                <div 
                  className={`lg:col-span-8 cursor-pointer ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                  onClick={() => setActiveProject(project)}
                  onMouseEnter={() => setCursorHovered("view")}
                  onMouseLeave={() => setCursorHovered(null)}
                >
                  <ImageReveal
                    src={project.image}
                    alt={project.title}
                    aspectClass="aspect-[16/10] md:aspect-[16/9.5] rounded-lg shadow-2xl shadow-black/80"
                  />
                </div>

                {/* Meta specifications & Narrative text block */}
                <div 
                  className={`lg:col-span-4 flex flex-col justify-center space-y-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {/* Monospace Indicator bar */}
                  <div className="flex items-center gap-3 font-mono text-xs text-gold-accent border-b border-white/10 pb-4">
                    <span>INDEX: {project.id}</span>
                    <span className="text-white/20">|</span>
                    <span>YEAR: {project.year}</span>
                    <span className="text-white/20">|</span>
                    <span>{project.category}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-cinzel text-4xl md:text-5xl lg:text-5vw font-normal tracking-tight leading-none text-white hover:text-gold-accent transition-colors">
                    <SplitText text={project.title} stagger={0.1} />
                  </h3>

                  {/* Camera EXIF snapshot summary */}
                  <div className="bg-white/[0.02] border border-white/5 rounded-lg p-5 space-y-3 font-mono text-xs text-slate-gray">
                    <div className="flex justify-between items-center text-white/55">
                      <span className="flex items-center gap-2"><Camera className="w-3" /> CAMERA</span>
                      <span>{project.camera}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>LENS</span>
                      <span className="text-white/80 shrink-0 text-[11px]">{project.lens}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-center text-[10px] uppercase tracking-wider text-gold-accent">
                      <div className="bg-white/5 py-1.5 rounded">ISO {project.specs.iso}</div>
                      <div className="bg-white/5 py-1.5 rounded">{project.specs.aperture}</div>
                      <div className="bg-white/5 py-1.5 rounded">{project.specs.shutter}</div>
                    </div>
                  </div>

                  {/* Interactive details */}
                  <p className="text-sm text-slate-gray font-light leading-relaxed">
                    {project.description}
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="group inline-flex items-center gap-2 font-mono text-xs text-white/80 hover:text-gold-accent transition-all duration-300 pointer-events-auto"
                      onMouseEnter={() => setCursorHovered("link")}
                      onMouseLeave={() => setCursorHovered(null)}
                    >
                      <span>Observe Full-Resolution Metadata</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 3: Stunning Responsive Horizontal Scrolling "Expeditions" */}
      <section id="expeditions" ref={horizontalPinRef} className="relative bg-zinc-950 overflow-hidden w-full">
        {/* On Desktop: Pins and Scrolls horizontally. On mobile: Swipes as vertical elegant strip */}
        <div className="md:hidden py-16 px-6 bg-zinc-950">
          <div className="mb-12 border-b border-white/5 pb-6">
            <span className="font-mono text-xs text-gold-accent tracking-widest uppercase">// GEOGRAPHY DISPATCHES</span>
            <h2 className="font-cinzel text-3xl text-white mt-1">ANALOG EXPEDITIONS</h2>
            <p className="text-xs text-slate-gray font-mono mt-2">SWIPE VERTICALLY TO PARSE TERRAIN</p>
          </div>
          
          <div className="space-y-10">
            {EXPEDITIONS.map((exp, idx) => (
              <div key={exp.id} className="space-y-4">
                <ImageReveal
                  src={exp.image}
                  alt={exp.title}
                  aspectClass="aspect-[16/10] rounded"
                  hoverScale={false}
                />
                <div className="flex justify-between items-end font-mono">
                  <div>
                    <span className="text-[10px] text-gold-accent">INDEX: {exp.id}</span>
                    <h3 className="font-cinzel text-xl text-white leading-tight mt-0.5">{exp.title}</h3>
                  </div>
                  <span className="text-[10px] text-slate-gray uppercase tracking-widest">{exp.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Pinning track wrapper */}
        <div className="hidden md:block min-h-screen relative">
          <div ref={horizontalTrackRef} className="flex h-screen items-center px-12 gap-12 w-[350vw] select-none">
            
            {/* Introductory scrolly block */}
            <div className="w-[80vw] shrink-0 pr-24 flex flex-col justify-center h-full max-w-[500px]">
              <span className="font-mono text-xs text-gold-accent tracking-[0.3em] uppercase block mb-4">
                // GEOGRAPHY DISPATCHES
              </span>
              <h2 className="font-cinzel text-5xl lg:text-7xl tracking-tighter text-white font-medium leading-[0.9] mb-6">
                ANALOG <br /> EXPEDITIONS
              </h2>
              <p className="text-sm text-slate-gray font-light leading-relaxed">
                Horizontal spatial scrolls from high-altitude ridge ranges, canopy densities, and frozen shores. Form captured under extreme temperatures on custom physical plates.
              </p>
              <div className="mt-8 flex items-center gap-4 text-slate-gray text-xs font-mono">
                <div className="w-8 h-[1px] bg-slate-gray/50 animate-pulse" />
                <span>SCROLL HORIZONTALLY</span>
              </div>
            </div>

            {/* Expedition Image Cards */}
            {EXPEDITIONS.map((exp) => (
              <div 
                key={exp.id} 
                className="w-[60vw] max-w-[650px] shrink-0 relative flex flex-col justify-center h-full"
              >
                <div 
                  className="overflow-hidden bg-zinc-90 w-full aspect-[16/10] relative group rounded-lg"
                  onMouseEnter={() => setCursorHovered("view")}
                  onMouseLeave={() => setCursorHovered(null)}
                >
                  <img
                    src={exp.image}
                    alt={exp.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 scale-[1.05] group-hover:scale-[1.01] transition-all duration-[2s] ease-out select-none"
                  />
                  {/* Static overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-90 pointer-events-none" />
                  
                  {/* Description tags anchored bottom inside frame */}
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end text-white z-10 font-mono">
                    <div className="space-y-1">
                      <span className="text-gold-accent text-[9px] tracking-widest uppercase block">{exp.id}</span>
                      <h3 className="font-cinzel text-2xl tracking-tight leading-none text-white">{exp.title}</h3>
                    </div>
                    <span className="text-[10px] tracking-widest text-[#a1a1a5] uppercase">{exp.location}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Outro endnote block */}
            <div className="w-[50vw] shrink-0 flex flex-col justify-center h-full px-12">
              <span className="font-mono text-[9px] text-white/30 uppercase tracking-[0.4em] mb-4">END OF COMPASS PATH</span>
              <h3 className="font-cinzel text-3xl text-gold-accent tracking-tight leading-snug">
                "The atmosphere cannot be coded, only intercepted."
              </h3>
              <p className="text-xs text-slate-gray font-mono mt-4">// EXPEDITION RECORDS COMPLETED 2026</p>
            </div>

          </div>
        </div>
      </section>

      {/* Section 4: Exhibitions Table (Elegant Horizontal Spacings) */}
      <section id="exhibitions" className="py-24 md:py-32 bg-bg-dark max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          <div className="lg:col-span-4 sticky top-24">
            <span className="font-mono text-xs text-gold-accent tracking-[0.2em] uppercase block mb-3">// GEOMETRIC MEMORIES</span>
            <h2 className="font-cinzel text-4xl sm:text-5xl lg:text-5xl font-normal leading-none text-white mb-6">
              EXHIBITIONS & <br /> RECOGNITIONS
            </h2>
            <p className="text-sm text-slate-gray font-light leading-relaxed">
              Our curated photographs are periodically hosted in critical gallery environments, showcasing original high-contrast prints with silver halide emulsion textures.
            </p>
            <div className="mt-8 flex items-center gap-2 bg-white/5 border border-white/10 p-4 rounded-lg font-mono text-[10px] text-slate-gray uppercase">
              <Award className="w-5 h-5 text-gold-accent" />
              <span>AWWWARDS FEATURING HONOREE 2025 // DESIGNED SCALE</span>
            </div>
          </div>

          <div className="lg:col-span-8 w-full border-t border-white/10 text-white font-mono">
            {EXHIBITIONS.map((ex, idx) => (
              <div 
                key={ex.id}
                className="group py-8 border-b border-white/5 flex flex-col md:flex-row justify-between md:items-center hover:bg-white/[0.01] transition-all duration-300 md:px-4 cursor-pointer"
                onMouseEnter={() => setCursorHovered("link")}
                onMouseLeave={() => setCursorHovered(null)}
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-4 text-slate-gray text-[10px]">
                    <span className="text-gold-accent">[{idx + 1}]</span>
                    <span>{ex.date}</span>
                  </div>
                  <h3 className="font-cinzel text-xl sm:text-2xl text-white group-hover:text-gold-accent transition-colors duration-300 tracking-tight leading-none font-normal">
                    {ex.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-slate-gray text-xs mt-4 md:mt-0 uppercase">
                  <span>{ex.location}</span>
                  <ArrowUpRight className="w-4 h-4 text-gold-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 5: Philosophies & Process (Heavy Split Text reveals) */}
      <section id="philosophies" className="py-24 md:py-36 bg-zinc-950 border-y border-white/5">
        <div className="max-w-[900px] mx-auto text-center px-6">
          <span className="font-mono text-[10px] text-gold-accent tracking-[0.4em] uppercase block mb-6">
            // PHILOSOPHY OF INTERCEPTION
          </span>
          <h2 className="font-cinzel text-4xl sm:text-5xl md:text-6vw font-normal tracking-tight text-white leading-tight mb-12">
            "I do not design the scene. <br /> I wait for the shadows to <br />
            <span className="italic font-light text-gold-accent">reveal their symmetry.</span>"
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left text-sm text-slate-gray font-light leading-relaxed border-t border-white/10 pt-12">
            <div>
              <p>
                In an era drowned in high-saturation synthetic visual noise and AI imagery, fine art photography must declare loyalty to the physical artifact. I observe the alignment of architectural mass and wait for transient light. When you reveal the framing through absolute patience, the visual structures organize themselves.
              </p>
            </div>
            <div>
              <p>
                Whether monitoring volcanic coastlines in Patagonia or raw concrete complexes in East Berlin, the process remains purely analog in mindset. No digital noise filters. No synthetic shadows. Only camera, prime glass, patience, and the visceral memory of ink.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Unified Luxury Footer & Contact */}
      <section id="contact" className="pt-24 pb-12 bg-bg-dark relative overflow-hidden">
        <div className="ambient-glow bottom-[-5%] left-1/2 transform -translate-x-1/2 opacity-5" />

        <div className="max-w-[1200px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end mb-20">
            
            <div className="lg:col-span-8 space-y-6">
              <span className="font-mono text-xs text-gold-accent tracking-widest uppercase block mb-2">// CAPTURE THE MOMENT</span>
              <h2 className="font-cinzel text-5xl sm:text-7xl lg:text-[7.5vw] font-bold leading-[0.85] text-white tracking-tighter">
                LET'S BRING <br />
                <span className="italic font-light text-gold-accent">AESTHETICS</span> TO LIFE
              </h2>
            </div>

            <div className="lg:col-span-4 flex flex-col justify-end space-y-6">
              <p className="text-sm text-slate-gray font-light max-w-sm">
                Curious about custom license permissions, framed gallery prints, or scheduling editorial dispatches in architectural design? Get in touch.
              </p>
              
              <a 
                href="mailto:chzeeshankashif.4704@gmail.com"
                className="group flex items-center justify-between p-4 border border-white/10 rounded-xl hover:border-gold-accent/60 bg-white/5 hover:bg-white/[0.01] transition-all duration-300 text-white font-mono text-xs uppercase"
                onMouseEnter={() => setCursorHovered("link")}
                onMouseLeave={() => setCursorHovered(null)}
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 text-gold-accent" />
                  <span>chzeeshankashif.4704@gmail.com</span>
                </div>
                <ArrowRight className="w-4 h-4 text-gold-accent group-hover:translate-x-1.5 transition-transform duration-300" />
              </a>
            </div>

          </div>

          {/* Social connections and copyrights column */}
          <div className="font-mono text-xs border-t border-white/10 pt-10 flex flex-col sm:flex-row justify-between items-center gap-6 text-slate-gray">
            <div className="flex items-center gap-6">
              <a 
                href="#" 
                className="hover:text-gold-accent transition-colors flex items-center gap-1.5"
                onMouseEnter={() => setCursorHovered("link")}
                onMouseLeave={() => setCursorHovered(null)}
              >
                <Instagram className="w-4 h-4" />
                <span>INSTAGRAM</span>
              </a>
              <span>/</span>
              <a 
                href="#" 
                className="hover:text-gold-accent transition-colors flex items-center gap-1.5"
                onMouseEnter={() => setCursorHovered("link")}
                onMouseLeave={() => setCursorHovered(null)}
              >
                <Compass className="w-4 h-4" />
                <span>FOUNDATION</span>
              </a>
            </div>

            <div className="text-center sm:text-right text-[10px] text-white/30 space-y-1">
              <p>DESIGNED & POWERED BY ZEXAN // AURA ARCHIVE</p>
              <p>© 2026 ZEXAN STUDIO. ALL METRICS PROTECTED.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- SPECTACULAR DETAIL OVERLAY MODAL FOR EACH PROJECT --- */}
      {activeProject && (
        <div className="fixed inset-0 z-50 bg-bg-dark/95 backdrop-blur-2xl overflow-y-auto animate-fade-in flex flex-col" style={{ scrollBehavior: "smooth" }}>
          
          <div className="noise-overlay" />

          {/* Modal Header bar */}
          <header className="sticky top-0 left-0 w-full bg-bg-dark/80 backdrop-blur border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center z-20">
            <div className="font-cinzel text-lg tracking-wider text-white">
              <span>PROJECT / </span>
              <span className="text-gold-accent italic">{activeProject.title}</span>
            </div>

            <button
              onClick={() => setActiveProject(null)}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:border-gold-accent hover:text-gold-accent font-mono text-xs uppercase text-slate-gray transition-colors cursor-pointer"
            >
              <span>Close analysis</span>
              <X className="w-4 h-4" />
            </button>
          </header>

          {/* Modal Details Grid */}
          <div className="flex-1 max-w-[1200px] mx-auto w-full px-6 md:px-12 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Massive Image Container */}
            <div className="lg:col-span-7 space-y-6">
              <div className="relative overflow-hidden aspect-[4/3] sm:aspect-[16/10] bg-zinc-900 rounded-lg shadow-2xl">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-mono text-xs text-slate-gray text-center leading-relaxed">
                EXIF Frame Capture Verified &bull; Studio Standard Reference sRGB Emulation &bull; Leica Sensor Linkage
              </p>
            </div>

            {/* Spec breakdown Sheet */}
            <div className="lg:col-span-5 flex flex-col space-y-8">
              
              <div className="space-y-2">
                <div className="font-mono text-xs text-gold-accent uppercase">// SENSOR SPECIFICATION SHEET</div>
                <h2 className="font-cinzel text-5xl md:text-6xl text-white font-normal uppercase leading-none tracking-tight">
                  {activeProject.title}
                </h2>
                <p className="text-xs font-mono text-slate-gray">{activeProject.category}</p>
              </div>

              {/* Core Descriptions */}
              <div className="text-sm text-slate-gray space-y-4 font-light leading-relaxed">
                <p>{activeProject.description}</p>
                <p>
                  This item is optimized for physical rendering scales up to 120cm x 180cm, meticulously printed on Hahnemühle Photo Rag Baryta 315gsm paper. The resulting depth replicates original silver halides with rich black parameters on high contrast.
                </p>
              </div>

              {/* Comprehensive EXIF metadata list */}
              <div className="border border-white/10 rounded-xl overflow-hidden font-mono text-xs text-slate-gray bg-white/[0.02]">
                <div className="px-5 py-4 bg-white/5 text-white/80 border-b border-white/10 font-bold tracking-wider">
                  CAMERA EXIF MANIFEST
                </div>

                <div className="divide-y divide-white/5">
                  <div className="px-5 py-3.5 flex justify-between">
                    <span>CAMERA SYSTEM</span>
                    <span className="text-white font-medium">{activeProject.camera}</span>
                  </div>
                  <div className="px-5 py-3.5 flex justify-between">
                    <span>OPTICS LENS</span>
                    <span className="text-white font-medium">{activeProject.lens}</span>
                  </div>
                  <div className="px-5 py-3.5 flex justify-between">
                    <span>ISO SPEED MODE</span>
                    <span className="text-gold-accent font-medium">{activeProject.specs.iso}</span>
                  </div>
                  <div className="px-5 py-3.5 flex justify-between">
                    <span>TARGET APERTURE RANGE</span>
                    <span className="text-gold-accent font-medium">{activeProject.specs.aperture}</span>
                  </div>
                  <div className="px-5 py-3.5 flex justify-between">
                    <span>SHUTTER SPEED CAPTURE</span>
                    <span className="text-gold-accent font-medium">{activeProject.specs.shutter}</span>
                  </div>
                  <div className="px-5 py-3.5 flex justify-between">
                    <span>YEAR ARCHIVED</span>
                    <span className="text-white font-medium">{activeProject.year}</span>
                  </div>
                  <div className="px-5 py-3.5 flex justify-between">
                    <span>ORIGINAL ENCODING</span>
                    <span className="text-white font-medium">14-BIT RAW DNG</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4">
                <a
                  href={`mailto:chzeeshankashif.4704@gmail.com?subject=Print License Request: Project ${activeProject.title}`}
                  className="flex-1 text-center py-3.5 bg-gold-accent text-bg-dark rounded-xl font-mono text-xs font-bold uppercase hover:bg-white hover:text-bg-dark transition-colors"
                >
                  Request Fine-Art Print
                </a>
                <button
                  onClick={() => setActiveProject(null)}
                  className="px-5 py-3.5 bg-white/5 hover:bg-white/10 text-white rounded-xl font-mono text-xs uppercase border border-white/10 transition-colors"
                >
                  Back to grid
                </button>
              </div>

            </div>

          </div>

          {/* Footer block inside the overlay */}
          <footer className="border-t border-white/5 py-8 text-center font-mono text-[10px] text-slate-gray mt-20">
            ZEXAN // AURA FINE-ART SYSTEM INTEGRATION &bull; ALL PRINTS REGISTERED VIA VERISART CRYPTO-LEDGER
          </footer>

        </div>
      )}

    </div>
  );
}
