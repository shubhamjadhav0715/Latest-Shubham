import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, Terminal, Layers3, ExternalLink } from 'lucide-react';

const projects = [
  { no:'01', name:'JARVIS', type:'PERSONAL AI / AUTOMATION', desc:'Building a personal AI assistant with voice, memory, automation and a secure local-first foundation.', stack:['Python','FastAPI','SQLite','AI'], link:'https://github.com/shubhamjadhav0715/JARVIS', color:'mint' },
  { no:'02', name:'Trinetra AI', type:'AI / QUANT SYSTEM', desc:'A crypto paper-trading intelligence system with market signals, risk controls and real-time price monitoring.', stack:['Node.js','MongoDB','Trading','AI'], link:'https://github.com/shubhamjadhav0715/trinetra-ai', color:'blue' },
  { no:'03', name:'StartGenie AI', type:'CLIENT PROJECT / FULL STACK', desc:'An AI-powered product with authentication, Google login, email verification and document export.', stack:['React','Express','MongoDB','OpenAI'], link:'#', color:'violet' },
  { no:'04', name:'RecruitEase', type:'FULL STACK WEB APP', desc:'A campus recruitment portal designed to connect students, recruiters and placement workflows.', stack:['MERN','JWT','Bcrypt'], link:'https://github.com/shubhamjadhav0715', color:'amber' },
];

const skills = ['React','JavaScript','Node.js','Express','MongoDB','Python','FastAPI','SQL','Git','REST APIs','AI Integration','Flutter — learning'];
const reveal = { hidden:{opacity:0,y:32}, visible:{opacity:1,y:0,transition:{duration:.65,ease:[.22,.8,.22,1]}} };

function Header(){
  const [open,setOpen]=useState(false);
  const links=[['About','#about'],['Work','#work'],['Journey','#journey'],['Contact','#contact']];
  return <header className="header"><a className="brand" href="#top">SJ<span>.</span></a><nav className={open?'nav open':'nav'}>{links.map(([l,h])=><a key={l} href={h} onClick={()=>setOpen(false)}>{l}</a>)}</nav><a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a><button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></header>
}
function SectionLabel({children}){return <div className="section-label"><span className="label-dot"/>{children}</div>}
function App(){
 const {scrollY}=useScroll(); const heroY=useTransform(scrollY,[0,700],[0,150]); const [time,setTime]=useState('');
 useEffect(()=>{const tick=()=>setTime(new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'}).format(new Date()));tick();const t=setInterval(tick,30000);return()=>clearInterval(t)},[]);
 return <><div className="noise"/><Header/>
 <main id="top">
  <section className="hero">
   <motion.div className="hero-grid" style={{y:heroY}}/>
   <div className="hero-content">
    <motion.div className="availability" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.3}}><span className="pulse"/> OPEN TO OPPORTUNITIES <span className="availability-time">· INDIA {time}</span></motion.div>
    <motion.p className="hero-kicker" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.45}}>SOFTWARE ENGINEER · FULL STACK · AI BUILDER</motion.p>
    <motion.h1 initial={{opacity:0,y:45}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.4}}><span>Building</span><br/><span className="outlined">what's next.</span></motion.h1>
    <motion.p className="hero-copy" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}>I turn ideas into digital experiences, intelligent tools<br className="desktop-break"/> and products that solve real problems.</motion.p>
    <motion.div className="hero-actions" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1}}><a className="btn-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="btn-ghost" href="#about">More about me <ArrowDown size={16}/></a></motion.div>
   </div>
   <motion.div className="portrait-wrap" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.5}}><div className="portrait-orbit orbit-one"/><div className="portrait-orbit orbit-two"/><div className="portrait-placeholder"><div className="portrait-initials">SJ</div><span>YOUR PHOTO<br/>GOES HERE</span></div><div className="portrait-tag"><Sparkles size={14}/> Curious by default</div></motion.div>
   <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line"/><span>01 — 04</span></div>
  </section>
  <section className="intro section" id="about"><div className="intro-left"><SectionLabel>01 / A LITTLE ABOUT ME</SectionLabel><h2>Developer by craft.<br/><span>Builder by nature.</span></h2></div><div className="intro-right"><p className="lead">Hey, I'm Shubham — a software engineer who loves building things that live at the intersection of technology, creativity and real-world impact.</p><p>From full-stack web apps to AI experiments, I enjoy taking an idea from a blank page to something people can actually use. Currently exploring AI, product engineering and better ways to build.</p><div className="stats"><div><strong>06<span>+</span></strong><small>MONTHS EXPERIENCE*</small></div><div><strong>04<span>+</span></strong><small>PROJECTS BUILT</small></div><div><strong>∞</strong><small>IDEAS IN PROGRESS</small></div></div></div></section>
  <section className="work section" id="work"><SectionLabel>02 / SELECTED PROJECTS</SectionLabel><div className="section-heading"><h2>Things I've<br/><span>put into motion.</span></h2><p>Ideas, experiments & products.<br/>Each one taught me something new.</p></div><div className="project-list">{projects.map((p,i)=><motion.a href={p.link} target={p.link.startsWith('http')?'_blank':undefined} rel="noreferrer" className={'project-card '+p.color} key={p.no} initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}} variants={reveal}><div className="project-number">{p.no}</div><div className="project-main"><div className="project-type">{p.type}</div><h3>{p.name}<ArrowUpRight className="project-arrow"/></h3><p>{p.desc}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div><div className="project-visual"><div className="visual-symbol">{i===0?<Sparkles/>:i===1?<Terminal/>:i===2?<Layers3/>:<Code2/>}</div><div className="visual-ring"/></div></motion.a>)}</div></section>
  <section className="skills section"><SectionLabel>03 / MY TOOLKIT</SectionLabel><div className="section-heading"><h2>Tools I use.<br/><span>Things I learn.</span></h2><p>Always evolving. Never finished.</p></div><div className="skill-cloud">{skills.map((s,i)=><motion.div key={s} className="skill-chip" initial={{opacity:0,scale:.85}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:i*.04}}>{s}<span>{String(i+1).padStart(2,'0')}</span></motion.div>)}</div></section>
  <section className="journey section" id="journey"><SectionLabel>04 / THE JOURNEY SO FAR</SectionLabel><h2 className="journey-title">Every chapter<br/><span>adds a new skill.</span></h2><div className="timeline"><div className="timeline-item"><span className="timeline-date">EDUCATION</span><div><h3>Bachelor of Computer Applications</h3><p>Computer science fundamentals, software development and the foundation for a career in technology.</p></div><span className="timeline-badge">BCA</span></div><div className="timeline-item"><span className="timeline-date">EXPERIENCE</span><div><h3>Software Engineer · Aspol Media</h3><p>6 months of professional experience building and working on software development projects.</p></div><span className="timeline-badge">01</span></div><div className="timeline-item"><span className="timeline-date">CURRENT</span><div><h3>Full Stack & AI Projects</h3><p>Building independent projects, exploring AI-powered products, backend architecture and automation.</p></div><span className="timeline-badge live"><span className="pulse"/> NOW</span></div></div></section>
  <section className="contact section" id="contact"><SectionLabel>05 / YOUR NEXT MOVE</SectionLabel><div className="contact-inner"><h2>Have an idea?<br/><span>Let's build it.</span></h2><p>I'm open to software engineering opportunities, collaborations and interesting projects. If you have something in mind, let's talk.</p><a className="contact-button" href="mailto:shubhamjadhav0715@gmail.com">Get in touch <ArrowUpRight/></a></div><div className="contact-orb"/></section>
 </main>
 <footer><a className="brand" href="#top">SJ<span>.</span></a><span>DESIGNED & BUILT WITH CURIOSITY</span><div className="socials"><a href="https://github.com/shubhamjadhav0715" target="_blank" rel="noreferrer"><Github/></a><a href="https://www.linkedin.com/in/shubhamjadhav7066149532/" target="_blank" rel="noreferrer"><Linkedin/></a><a href="mailto:shubhamjadhav0715@gmail.com"><Mail/></a></div><span>© 2026 SHUBHAM JADHAV</span></footer>
 </>;
}
export default App;