import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// ─── RESPONSIVE HOOK ──────────────────────────────────────────────────────────
const useWidth = () => {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const handler = () => setW(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return w;
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const SKILLS = [
  { label: "Languages",  value: "Python · Java · JavaScript" },
  { label: "Frontend",   value: "React.js · HTML5 · CSS3 · Responsive UI" },
  { label: "Backend",    value: "Node.js · Express.js · REST APIs · JWT · OAuth2" },
  { label: "Databases",  value: "MongoDB · PostgreSQL · MySQL" },
  { label: "Testing",    value: "Selenium · Rest Assured · Postman · JMeter · Appium" },
  { label: "Tools",      value: "Git · GitHub · Vercel · VS Code · CI/CD" },
];

const PROJECTS = [
  {
    num: "01", name: "Upgrade Skills Platform", type: "Full Stack",
    desc: "Scalable MERN-stack learning platform with REST API integration, JWT auth, responsive UI, and Vercel CI/CD deployment.",
    tech: "React.js · Node.js · Express.js · MongoDB",
    link: "https://upgrade-skills-three.vercel.app", color: "#7621B0",
    highlights: [
      "Built with the full MERN stack — React, Node/Express, MongoDB",
      "JWT authentication and protected API routes",
      "Responsive UI with React Hooks and reusable components",
      "Deployed on Vercel with GitHub Actions CI/CD",
    ],
  },
  {
    num: "02", name: "HENNGE Backend Challenge", type: "Backend",
    desc: "RFC6238 TOTP generation with SHA-512, authenticated API requests via HTTP Basic Auth, and GitHub Secret Gist integration.",
    tech: "Python · RFC6238 · API Integration · TOTP",
    link: "#", color: "#B600A8",
    highlights: [
      "RFC6238 compliant 10-digit TOTP via SHA-512 hashing",
      "HTTP Basic Authentication for secure API requests",
      "GitHub Secret Gist for token-based data exchange",
      "Strong debugging and backend engineering skills",
    ],
  },
  {
    num: "03", name: "Legal Doc Management", type: "AI / Full Stack",
    desc: "AI-powered legal document platform with intelligent search, role-based access control, and REST API-connected frontend/backend.",
    tech: "Python · React.js · MongoDB · PostgreSQL",
    link: "#", color: "#BE4C00",
    highlights: [
      "AI-powered document ingestion with metadata indexing",
      "Role-based access control for multi-user management",
      "Dual DB: MongoDB for docs, PostgreSQL for relational data",
      "REST API connecting React frontend to Python backend",
    ],
  },
];

const SERVICES = [
  { num: "01", name: "Full Stack Development",   desc: "End-to-end MERN applications from responsive React frontends to robust Node/Express backends." },
  { num: "02", name: "Backend Engineering",       desc: "Scalable REST API design, JWT/OAuth2 authentication, and secure backend workflows." },
  { num: "03", name: "API Testing & Automation", desc: "Comprehensive suites using Selenium, Rest Assured, Postman, and JMeter." },
  { num: "04", name: "Database Design",          desc: "Schema design and optimisation across MongoDB, PostgreSQL, and MySQL." },
  { num: "05", name: "CI/CD & Deployment",       desc: "Git-driven pipelines, Vercel deployments, and automated workflows." },
];

const CERTS = [
  "Generative AI — Infosys Springboard",
  "Front End Web Dev — Infosys Springboard",
  "Cloud Computing — NPTEL",
  "Full Stack MERN — Cipher Schools",
];

const MARQUEE_ITEMS = [
  "Full Stack Dev","React.js","Node.js","Python","MongoDB","REST APIs",
  "JWT Auth","PostgreSQL","Selenium","CI/CD","Express.js","OAuth2",
  "TypeScript","Git/GitHub","Vercel","Java","Postman","JMeter",
];

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
const Grad = ({ children, style = {} }) => (
  <span style={{
    background: "linear-gradient(180deg,#646973 0%,#BBCCD7 100%)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    backgroundClip: "text", ...style,
  }}>{children}</span>
);

const FadeIn = ({ children, delay = 0, duration = 0.7, x = 0, y = 30, style = {} }) => (
  <motion.div
    style={style}
    initial={{ opacity: 0, x, y }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: "40px", amount: 0 }}
    transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
  >
    {children}
  </motion.div>
);

const HireBtn = ({ small }) => (
  <a href="mailto:gyanp2552@gmail.com" style={{
    background: "linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)",
    boxShadow: "0 4px 4px rgba(181,1,167,.25),inset 4px 4px 12px #7721B1",
    outline: "2px solid #fff", outlineOffset: "-3px",
    borderRadius: 9999, color: "#fff", fontWeight: 500,
    textTransform: "uppercase", letterSpacing: "0.12em",
    padding: small ? "10px 24px" : "13px 36px",
    fontSize: small ? "0.72rem" : "0.82rem",
    display: "inline-block", textDecoration: "none",
    cursor: "pointer", transition: "opacity .2s",
    whiteSpace: "nowrap",
  }}
    onMouseEnter={e => e.currentTarget.style.opacity = ".85"}
    onMouseLeave={e => e.currentTarget.style.opacity = "1"}
  >Hire Me</a>
);

// ─── HERO ─────────────────────────────────────────────────────────────────────
const HeroSection = () => {
  const w = useWidth();
  const isMobile  = w < 640;
  const isTablet  = w >= 640 && w < 1024;
  const [mouse, setMouse] = useState({ x: -999, y: -999 });
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const m = e => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);

  const px = isMobile ? "1.2rem" : isTablet ? "2rem" : "3.5rem";

  return (
    <section style={{ minHeight: "100dvh", background: "#0C0C0C", display: "flex", flexDirection: "column", overflow: "hidden", position: "relative" }}>
      {/* blob */}
      {!isMobile && <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(182,0,168,.14) 0%,transparent 70%)", left: mouse.x - 250, top: mouse.y - 250, pointerEvents: "none", transition: "left .8s ease,top .8s ease", zIndex: 0 }} />}

      {/* NAV */}
      <FadeIn delay={0} y={-20}>
        <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: `1.5rem ${px} 0`, position: "relative", zIndex: 20 }}>
          <span style={{ color: "#D7E2EA", fontWeight: 700, fontSize: "1.1rem", letterSpacing: ".15em", textTransform: "uppercase" }}>GP</span>

          {/* Desktop links */}
          {!isMobile && (
            <div style={{ display: "flex", gap: isTablet ? "1.5rem" : "2.5rem" }}>
              {["About","Skills","Projects","Contact"].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} style={{ color: "#D7E2EA", textDecoration: "none", fontWeight: 500, textTransform: "uppercase", letterSpacing: ".1em", fontSize: "clamp(.75rem,1.1vw,.95rem)", opacity: .75, transition: "opacity .2s" }}
                  onMouseEnter={e => e.currentTarget.style.opacity="1"} onMouseLeave={e => e.currentTarget.style.opacity=".75"}>{l}</a>
              ))}
            </div>
          )}

          {/* Mobile hamburger */}
          {isMobile && (
            <button onClick={() => setMenuOpen(o => !o)} style={{ background: "none", border: "none", cursor: "pointer", padding: "0.5rem", display: "flex", flexDirection: "column", gap: 5 }}>
              {[0,1,2].map(i => <span key={i} style={{ display: "block", width: 22, height: 2, background: "#D7E2EA", borderRadius: 2, transition: "all .3s",
                transform: menuOpen ? (i===0?"rotate(45deg) translate(5px,5px)":i===2?"rotate(-45deg) translate(5px,-5px)":"scale(0)") : "none",
                opacity: menuOpen && i===1 ? 0 : 1 }} />)}
            </button>
          )}

          {!isMobile && (
            <a href="https://github.com/GYANPRAKASH54" target="_blank" rel="noreferrer"
              style={{ color:"#D7E2EA", textDecoration:"none", fontWeight:500, fontSize:"clamp(.75rem,1.1vw,.95rem)", letterSpacing:".1em", textTransform:"uppercase", opacity:.75, transition:"opacity .2s" }}
              onMouseEnter={e=>e.currentTarget.style.opacity="1"} onMouseLeave={e=>e.currentTarget.style.opacity=".75"}>GitHub ↗</a>
          )}
        </nav>
      </FadeIn>

      {/* Mobile menu overlay */}
      {isMobile && menuOpen && (
        <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} style={{ position:"absolute", top:0, left:0, right:0, background:"#0C0C0C", zIndex:15, padding:"5rem 2rem 2rem", display:"flex", flexDirection:"column", gap:"1.5rem", borderBottom:"1px solid rgba(215,226,234,.1)" }}>
          {["About","Skills","Projects","Contact"].map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={()=>setMenuOpen(false)} style={{ color:"#D7E2EA", textDecoration:"none", fontWeight:600, textTransform:"uppercase", letterSpacing:".12em", fontSize:"1.3rem", opacity:.8 }}>{l}</a>
          ))}
          <a href="https://github.com/GYANPRAKASH54" target="_blank" rel="noreferrer" style={{ color:"#D7E2EA", textDecoration:"none", fontWeight:500, textTransform:"uppercase", letterSpacing:".1em", fontSize:"0.9rem", opacity:.5, marginTop:"1rem" }}>GitHub ↗</a>
        </motion.div>
      )}

      {/* HEADING */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", padding:`0 ${px}`, position:"relative", zIndex:5, paddingTop: isMobile ? "2rem" : "0" }}>
        <FadeIn delay={0.15} y={40}>
          <h1 style={{ fontFamily:"'Kanit',sans-serif", fontWeight:900, textTransform:"uppercase", letterSpacing:"-0.03em", lineHeight:0.88, fontSize:"clamp(3.8rem,14vw,13rem)", marginBottom:"0.05em" }}>
            <Grad>Gyan</Grad>
          </h1>
          <h1 style={{ fontFamily:"'Kanit',sans-serif", fontWeight:900, textTransform:"uppercase", letterSpacing:"-0.03em", lineHeight:0.88, fontSize:"clamp(3.8rem,14vw,13rem)", color:"#D7E2EA" }}>
            Prakash
          </h1>
        </FadeIn>

        {/* BOTTOM BAR */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems: isMobile ? "flex-start" : "flex-end", marginTop: isMobile ? "2rem" : "2.5rem", flexWrap:"wrap", gap:"1.5rem" }}>
          <FadeIn delay={0.35} y={20}>
            <p style={{ color:"#D7E2EA", fontWeight:300, textTransform:"uppercase", letterSpacing:".08em", lineHeight:1.55, fontSize:"clamp(.78rem,1.2vw,1rem)", maxWidth:260, opacity:.8 }}>
              Full Stack Developer &<br />Backend Engineer<br />@ LPU, Punjab
            </p>
          </FadeIn>

          <FadeIn delay={0.45} y={20}>
            <div style={{ textAlign:"center" }}>
              <div style={{ display:"flex", gap: isMobile ? "1.2rem" : "2rem", justifyContent:"center", marginBottom:"1.2rem", flexWrap:"wrap" }}>
                {[{label:"5+",sub:"Projects"},{label:"2+",sub:"Internships"},{label:"4",sub:"Certs"}].map(({label,sub})=>(
                  <div key={sub} style={{ textAlign:"center" }}>
                    <div style={{ fontSize:"clamp(1.6rem,3vw,2.6rem)", fontWeight:900, color:"#D7E2EA", lineHeight:1 }}>{label}</div>
                    <div style={{ fontSize:"0.68rem", color:"#D7E2EA", opacity:.45, textTransform:"uppercase", letterSpacing:".1em" }}>{sub}</div>
                  </div>
                ))}
              </div>
              <HireBtn small={isMobile} />
            </div>
          </FadeIn>

          {!isMobile && (
            <FadeIn delay={0.55} y={20}>
              <div style={{ maxWidth:200 }}>
                <div style={{ width:1, height:50, background:"linear-gradient(to bottom,transparent,rgba(215,226,234,.25))", marginBottom:".8rem", marginLeft:"auto" }} />
                <p style={{ color:"#D7E2EA", opacity:.4, fontSize:".68rem", textTransform:"uppercase", letterSpacing:".12em", lineHeight:1.6, textAlign:"right" }}>
                  Available for<br />full-time roles &<br />freelance projects
                </p>
              </div>
            </FadeIn>
          )}
        </div>
      </div>

      <div style={{ textAlign:"center", padding:"1.5rem 0", position:"relative", zIndex:5 }}>
        <motion.div animate={{y:[0,7,0]}} transition={{repeat:Infinity,duration:1.8,ease:"easeInOut"}} style={{color:"#D7E2EA",opacity:.3,fontSize:"1.3rem"}}>↓</motion.div>
      </div>
    </section>
  );
};

// ─── MARQUEE ──────────────────────────────────────────────────────────────────
const MarqueeSection = () => {
  const [offset, setOffset] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const fn = () => {
      if (!ref.current) return;
      const top = ref.current.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - top + window.innerHeight) * 0.22);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const row1 = [...MARQUEE_ITEMS,...MARQUEE_ITEMS,...MARQUEE_ITEMS];
  const row2 = [...MARQUEE_ITEMS.slice(9),...MARQUEE_ITEMS.slice(9),...MARQUEE_ITEMS.slice(9)];
  const Item = ({text,accent}) => (
    <div style={{ display:"flex", alignItems:"center", gap:"1rem", flexShrink:0, padding:"0 1.5rem" }}>
      <span style={{ fontSize:"clamp(1rem,2.2vw,1.8rem)", fontWeight:accent?700:400, color:accent?"#B600A8":"#D7E2EA", textTransform:"uppercase", letterSpacing:".08em", opacity:accent?1:.35, whiteSpace:"nowrap" }}>{text}</span>
      <span style={{ color:"#7621B0", fontSize:".75em", opacity:.5 }}>✦</span>
    </div>
  );
  return (
    <section ref={ref} style={{ background:"#0C0C0C", padding:"4rem 0 2.5rem", overflow:"hidden" }}>
      <div style={{ display:"flex", flexDirection:"column", gap:".8rem" }}>
        {[{items:row1,dir:1},{items:row2,dir:-1}].map(({items,dir},ri)=>(
          <div key={ri} style={{ display:"flex", transform:`translateX(${dir*(offset-200)}px)`, willChange:"transform", borderTop:"1px solid rgba(215,226,234,.07)", borderBottom:"1px solid rgba(215,226,234,.07)", padding:".85rem 0" }}>
            {items.map((t,i)=><Item key={i} text={t} accent={i%5===0}/>)}
          </div>
        ))}
      </div>
    </section>
  );
};

// ─── ABOUT ────────────────────────────────────────────────────────────────────
const AboutSection = () => {
  const w = useWidth();
  const isMobile = w < 640;
  const aboutText = "Results-driven CS undergraduate skilled in Full Stack Development, Backend Engineering, API Testing, and Automation Testing. I build scalable MERN applications, secure REST APIs, and reliable CI/CD workflows — turning ideas into production-ready products.";

  return (
    <section id="about" style={{ minHeight:"100vh", background:"#0C0C0C", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"6rem 5vw", position:"relative", overflow:"hidden" }}>
      {/* corner brackets */}
      {[{top:"6%",left:"3%"},{top:"6%",right:"3%"},{bottom:"6%",left:"3%"},{bottom:"6%",right:"3%"}].map((pos,i)=>(
        <div key={i} style={{ position:"absolute",...pos, width:isMobile?40:55, height:isMobile?40:55,
          borderTop:i<2?"2px solid rgba(182,0,168,.35)":"none",
          borderBottom:i>=2?"2px solid rgba(182,0,168,.35)":"none",
          borderLeft:i%2===0?"2px solid rgba(182,0,168,.35)":"none",
          borderRight:i%2===1?"2px solid rgba(182,0,168,.35)":"none" }} />
      ))}
      <FadeIn delay={0} y={40}>
        <h2 style={{ fontFamily:"'Kanit',sans-serif", fontWeight:900, textTransform:"uppercase", fontSize:"clamp(3rem,11vw,9rem)", letterSpacing:"-0.03em", lineHeight:.9, marginBottom:"2.5rem", textAlign:"center" }}>
          <Grad>About Me</Grad>
        </h2>
      </FadeIn>
      <FadeIn delay={0.15} y={20} style={{ maxWidth:620, textAlign:"center", marginBottom:"3rem" }}>
        <p style={{ fontSize:"clamp(.95rem,1.7vw,1.2rem)", color:"#D7E2EA", fontWeight:300, lineHeight:1.8, opacity:.8 }}>{aboutText}</p>
      </FadeIn>
      {/* Education */}
      <FadeIn delay={0.3} y={20}>
        <div style={{ display:"flex", flexDirection:"column", gap:".9rem", maxWidth:520, width:"100%" }}>
          <div style={{ color:"#D7E2EA", opacity:.3, textTransform:"uppercase", letterSpacing:".18em", fontSize:".65rem", marginBottom:".4rem" }}>Education</div>
          {[
            { year:"Since 2022", title:"B.Tech CSE", place:"Lovely Professional University, Punjab" },
            { year:"2021–22",    title:"Intermediate PCM — 81.8%", place:"Gyan Niketan School, Patna" },
            { year:"2019–20",    title:"Matriculation — 85.2%",    place:"Loyola High School, Patna" },
          ].map((ed,i)=>(
            <div key={i} style={{ display:"flex", gap:"1.2rem", alignItems:"flex-start", borderLeft:"2px solid rgba(182,0,168,.28)", paddingLeft:"1.2rem" }}>
              <span style={{ color:"#7621B0", fontSize:".72rem", minWidth:70, opacity:.8, marginTop:2, fontFamily:"monospace" }}>{ed.year}</span>
              <div>
                <div style={{ color:"#D7E2EA", fontSize:".9rem", fontWeight:500 }}>{ed.title}</div>
                <div style={{ color:"#D7E2EA", opacity:.35, fontSize:".75rem" }}>{ed.place}</div>
              </div>
            </div>
          ))}
        </div>
      </FadeIn>
      <FadeIn delay={0.5} y={20} style={{ marginTop:"2.5rem" }}><HireBtn /></FadeIn>
    </section>
  );
};

// ─── SKILLS ───────────────────────────────────────────────────────────────────
const SkillsSection = () => {
  const w = useWidth();
  const isMobile = w < 640;
  return (
    <section id="skills" style={{ background:"#fff", borderRadius:"50px 50px 0 0", padding: isMobile ? "4rem 1.5rem 3rem" : "6rem 5vw 4rem" }}>
      <FadeIn delay={0} y={40}>
        <h2 style={{ fontFamily:"'Kanit',sans-serif", fontWeight:900, textTransform:"uppercase", fontSize:"clamp(3rem,11vw,9rem)", color:"#0C0C0C", letterSpacing:"-0.03em", lineHeight:.9, textAlign:"center", marginBottom:"3rem" }}>Skills</h2>
      </FadeIn>
      <div style={{ maxWidth:860, margin:"0 auto" }}>
        {SKILLS.map((s,i)=>(
          <FadeIn key={s.label} delay={i*.07} y={20}>
            <div style={{ display:"flex", gap: isMobile?"1rem":"2rem", alignItems:"flex-start", borderTop:"1px solid rgba(12,12,12,.1)", padding: isMobile?"1.3rem 0":"1.8rem 0", flexWrap: isMobile ? "wrap" : "nowrap" }}>
              <span style={{ fontWeight:900, fontSize: isMobile?"2.5rem":"clamp(2rem,6vw,5.5rem)", color:"rgba(12,12,12,.07)", lineHeight:1, minWidth: isMobile?40:60, fontFamily:"'Kanit',sans-serif" }}>0{i+1}</span>
              <div style={{ flex:1, minWidth: isMobile ? "0" : "auto" }}>
                <div style={{ fontWeight:600, fontSize:"clamp(.9rem,1.7vw,1.4rem)", color:"#0C0C0C", textTransform:"uppercase", letterSpacing:".05em", marginBottom:".25rem" }}>{s.label}</div>
                <div style={{ fontWeight:300, fontSize:"clamp(.82rem,1.3vw,1.05rem)", color:"#0C0C0C", opacity:.5, lineHeight:1.5 }}>{s.value}</div>
              </div>
            </div>
          </FadeIn>
        ))}
        <div style={{ borderTop:"1px solid rgba(12,12,12,.1)" }} />
      </div>
    </section>
  );
};

// ─── SERVICES ─────────────────────────────────────────────────────────────────
const ServicesSection = () => {
  const w = useWidth();
  const isMobile = w < 640;
  return (
    <section id="experience" style={{ background:"#fff", padding: isMobile ? "2rem 1.5rem 4rem" : "3rem 5vw 5rem" }}>
      <FadeIn delay={0} y={40}>
        <h2 style={{ fontFamily:"'Kanit',sans-serif", fontWeight:900, textTransform:"uppercase", fontSize:"clamp(3rem,11vw,9rem)", color:"#0C0C0C", letterSpacing:"-0.03em", lineHeight:.9, textAlign:"center", marginBottom:"3rem" }}>Services</h2>
      </FadeIn>
      <div style={{ maxWidth:860, margin:"0 auto" }}>
        {SERVICES.map((s,i)=>(
          <FadeIn key={s.num} delay={i*.08} y={20}>
            <div style={{ display:"flex", gap: isMobile?"1rem":"2rem", alignItems:"flex-start", borderTop:"1px solid rgba(12,12,12,.1)", padding: isMobile?"1.5rem 0":"2.2rem 0" }}>
              <span style={{ fontWeight:900, fontSize: isMobile?"2rem":"clamp(2rem,7vw,7rem)", color:"rgba(12,12,12,.05)", lineHeight:1, minWidth: isMobile?38:70, fontFamily:"'Kanit',sans-serif", flexShrink:0 }}>{s.num}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:500, fontSize:"clamp(.92rem,1.8vw,1.6rem)", color:"#0C0C0C", textTransform:"uppercase", letterSpacing:".04em", marginBottom:".4rem" }}>{s.name}</div>
                <div style={{ fontWeight:300, fontSize:"clamp(.82rem,1.4vw,1.05rem)", color:"#0C0C0C", opacity:.5, lineHeight:1.6, maxWidth:500 }}>{s.desc}</div>
              </div>
            </div>
          </FadeIn>
        ))}
        <div style={{ borderTop:"1px solid rgba(12,12,12,.1)" }} />
      </div>
      {/* Experience chips */}
      <FadeIn delay={0.3} y={20}>
        <div style={{ maxWidth:860, margin:"2.5rem auto 0" }}>
          <div style={{ color:"#0C0C0C", opacity:.35, textTransform:"uppercase", letterSpacing:".18em", fontSize:".65rem", marginBottom:".8rem" }}>Experience</div>
          <div style={{ display:"flex", gap:".8rem", flexWrap:"wrap" }}>
            {[
              {role:"Full Stack Dev Intern", co:"Code Alpha",    period:"Feb–Mar 2025"},
              {role:"MERN Stack Intern",     co:"Cipher Schools",period:"Jun–Jul 2024"},
            ].map(exp=>(
              <div key={exp.co} style={{ border:"1.5px solid rgba(12,12,12,.18)", borderRadius:100, padding:".6rem 1.3rem" }}>
                <div style={{ fontWeight:600, fontSize:".85rem", color:"#0C0C0C" }}>{exp.role} @ {exp.co}</div>
                <div style={{ fontWeight:300, fontSize:".72rem", color:"#0C0C0C", opacity:.45 }}>{exp.period}</div>
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  );
};

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const ProjectCard = ({ project, index, progress }) => {
  const w = useWidth();
  const isMobile = w < 640;
  const isTablet = w >= 640 && w < 900;
  const total = PROJECTS.length;
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(progress, [index/total, (index+1)/total], [1, targetScale]);

  return (
    <div style={{ height: isMobile ? "auto" : "85vh", display:"flex", alignItems:"center", justifyContent:"center", marginBottom: isMobile ? "1.5rem" : 0 }}>
      <motion.div style={{
        scale: isMobile ? 1 : scale,
        position: isMobile ? "relative" : "sticky",
        top: isMobile ? "auto" : `${90 + index * 22}px`,
        width:"100%", maxWidth:1080,
        borderRadius: isMobile ? 28 : 44,
        border:"2px solid rgba(215,226,234,.2)",
        background:"#111",
        padding: isMobile ? "1.3rem" : isTablet ? "1.8rem" : "2.5rem",
        overflow:"hidden",
      }}>
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom: isMobile?"1rem":"1.5rem", flexWrap:"wrap", gap:".8rem" }}>
          <div style={{ display:"flex", alignItems:"center", gap: isMobile?"1rem":"1.5rem" }}>
            <span style={{ fontWeight:900, fontSize: isMobile?"2.5rem":"clamp(2.5rem,5.5vw,5.5rem)", fontFamily:"'Kanit',sans-serif",
              background:`linear-gradient(180deg,${project.color}88 0%,${project.color} 100%)`,
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", lineHeight:1 }}>{project.num}</span>
            <div>
              <div style={{ color:"#D7E2EA", opacity:.35, textTransform:"uppercase", letterSpacing:".15em", fontSize:".62rem" }}>{project.type}</div>
              <div style={{ color:"#D7E2EA", fontWeight:700, fontSize:"clamp(.85rem,1.8vw,1.35rem)", textTransform:"uppercase", letterSpacing:".05em" }}>{project.name}</div>
            </div>
          </div>
          {project.link !== "#" && (
            <a href={project.link} target="_blank" rel="noreferrer"
              style={{ border:"2px solid rgba(215,226,234,.35)", borderRadius:9999, color:"#D7E2EA", padding: isMobile?".5rem 1rem":".6rem 1.6rem", textDecoration:"none", fontWeight:500, textTransform:"uppercase", letterSpacing:".1em", fontSize:".68rem", transition:"background .2s", whiteSpace:"nowrap" }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(215,226,234,.08)"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
              View ↗
            </a>
          )}
        </div>
        {/* Body */}
        <div style={{ display:"grid", gridTemplateColumns: isMobile?"1fr":"1fr 1fr", gap:".9rem" }}>
          {/* desc */}
          <div style={{ background:"rgba(215,226,234,.04)", borderRadius: isMobile?18:24, padding: isMobile?"1.1rem":"1.8rem", display:"flex", flexDirection:"column", justifyContent:"space-between", gap:"1rem" }}>
            <p style={{ color:"#D7E2EA", opacity:.65, fontSize:"clamp(.82rem,1.3vw,1.02rem)", lineHeight:1.75, fontWeight:300 }}>{project.desc}</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:".4rem" }}>
              {project.tech.split(" · ").map(t=>(
                <span key={t} style={{ background:`${project.color}16`, border:`1px solid ${project.color}50`, borderRadius:100, padding:".28rem .8rem", color:project.color, fontSize:".65rem", fontWeight:500, textTransform:"uppercase", letterSpacing:".08em" }}>{t}</span>
              ))}
            </div>
          </div>
          {/* highlights */}
          <div style={{ background:`linear-gradient(135deg,${project.color}14 0%,transparent 100%)`, border:`1px solid ${project.color}28`, borderRadius: isMobile?18:24, padding: isMobile?"1.1rem":"1.8rem", display:"flex", flexDirection:"column", gap:".9rem" }}>
            {project.highlights.map((h,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:".85rem" }}>
                <span style={{ width:5, height:5, borderRadius:"50%", background:project.color, marginTop:".48rem", flexShrink:0, boxShadow:`0 0 6px ${project.color}` }} />
                <span style={{ color:"#D7E2EA", opacity:.6, fontSize:"clamp(.78rem,1.25vw,.97rem)", lineHeight:1.65, fontWeight:300 }}>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ProjectsSection = () => {
  const w = useWidth();
  const isMobile = w < 640;
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start","end end"] });
  return (
    <section id="projects" ref={containerRef} style={{ background:"#0C0C0C", borderRadius:"50px 50px 0 0", marginTop:"-2.5rem", position:"relative", zIndex:10, padding: isMobile ? "4rem 1.2rem 3rem" : "6rem 5vw" }}>
      <FadeIn delay={0} y={40}>
        <h2 style={{ fontFamily:"'Kanit',sans-serif", fontWeight:900, textTransform:"uppercase", fontSize:"clamp(3rem,11vw,9rem)", letterSpacing:"-0.03em", lineHeight:.9, textAlign:"center", marginBottom: isMobile ? "2.5rem" : "4rem" }}>
          <Grad>Projects</Grad>
        </h2>
      </FadeIn>
      {PROJECTS.map((p,i)=><ProjectCard key={p.num} project={p} index={i} progress={scrollYProgress}/>)}
    </section>
  );
};

// ─── CERTS ────────────────────────────────────────────────────────────────────
const CertsSection = () => (
  <section style={{ background:"#0C0C0C", padding:"3rem 5vw 2rem" }}>
    <FadeIn delay={0} y={20}>
      <div style={{ maxWidth:860, margin:"0 auto" }}>
        <div style={{ color:"#D7E2EA", opacity:.25, textTransform:"uppercase", letterSpacing:".2em", fontSize:".62rem", marginBottom:"1.5rem", textAlign:"center" }}>Certifications</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:".6rem", justifyContent:"center" }}>
          {CERTS.map((c,i)=>(
            <FadeIn key={i} delay={i*.08} y={10}>
              <div style={{ border:"1px solid rgba(182,0,168,.3)", borderRadius:100, padding:".55rem 1.2rem", color:"#D7E2EA", fontSize:"clamp(.72rem,1.1vw,.82rem)", opacity:.7, letterSpacing:".05em", whiteSpace:"nowrap" }}>{c}</div>
            </FadeIn>
          ))}
        </div>
      </div>
    </FadeIn>
  </section>
);

// ─── CONTACT ──────────────────────────────────────────────────────────────────
const ContactSection = () => {
  const w = useWidth();
  const isMobile = w < 640;
  return (
    <section id="contact" style={{ background:"#0C0C0C", padding: isMobile ? "5rem 1.5rem 3rem" : "6rem 5vw 4rem", textAlign:"center", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 40% at 50% 100%,rgba(182,0,168,.1) 0%,transparent 70%)", pointerEvents:"none" }} />
      <FadeIn delay={0} y={40}>
        <h2 style={{ fontFamily:"'Kanit',sans-serif", fontWeight:900, textTransform:"uppercase", fontSize:"clamp(2.8rem,10vw,8.5rem)", letterSpacing:"-0.03em", lineHeight:.9, marginBottom:"1.5rem" }}>
          <Grad>Let&apos;s Build</Grad>
        </h2>
        <p style={{ color:"#D7E2EA", opacity:.45, fontSize:"clamp(.83rem,1.4vw,1.05rem)", maxWidth:380, margin:"0 auto 2.5rem", lineHeight:1.65 }}>
          Open to full-time roles, freelance projects, and interesting collaborations.
        </p>
      </FadeIn>
      <FadeIn delay={0.2} y={20}>
        <div style={{ display:"flex", justifyContent:"center", gap:".9rem", flexWrap:"wrap", marginBottom:"3.5rem" }}>
          <HireBtn small={isMobile} />
          {[
            {label:"LinkedIn ↗", href:"https://linkedin.com/in/gyanprakash27"},
            {label:"GitHub ↗",   href:"https://github.com/GYANPRAKASH54"},
          ].map(({label,href})=>(
            <a key={label} href={href} target="_blank" rel="noreferrer"
              style={{ border:"2px solid rgba(215,226,234,.25)", borderRadius:9999, color:"#D7E2EA", padding: isMobile?"10px 20px":"13px 32px", textDecoration:"none", fontWeight:500, textTransform:"uppercase", letterSpacing:".1em", fontSize: isMobile?".7rem":".8rem", transition:"background .2s", whiteSpace:"nowrap" }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(215,226,234,.06)"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>{label}</a>
          ))}
        </div>
      </FadeIn>
      <div style={{ borderTop:"1px solid rgba(215,226,234,.07)", paddingTop:"1.8rem", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:".8rem" }}>
        <span style={{ color:"#D7E2EA", opacity:.2, fontSize:".7rem", letterSpacing:".1em", textTransform:"uppercase" }}>© 2026 Gyan Prakash</span>
        <span style={{ color:"#D7E2EA", opacity:.2, fontSize:".7rem", letterSpacing:".08em", textTransform:"uppercase", wordBreak:"break-all" }}>gyanp2552@gmail.com · +91 8210895737</span>
      </div>
    </section>
  );
};

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html,body{background:#0C0C0C;font-family:'Kanit',sans-serif;scroll-behavior:smooth;-webkit-tap-highlight-color:transparent}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-track{background:#0C0C0C}
        ::-webkit-scrollbar-thumb{background:#7621B0;border-radius:2px}
        a{-webkit-tap-highlight-color:transparent}
      `}</style>
      <div style={{ background:"#0C0C0C", overflowX:"clip", fontFamily:"'Kanit',sans-serif" }}>
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <SkillsSection />
        <ServicesSection />
        <ProjectsSection />
        <CertsSection />
        <ContactSection />
      </div>
    </>
  );
}