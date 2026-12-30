import Link from "next/link";
import { Award, Globe, Phone, Mail, ShieldCheck, TrendingUp, Clock, Code, ArrowRight, Check } from "lucide-react";
import GoogleReviews from "@/components/GoogleReviews";
import { portfolioProjects } from "@/data/portfolioData";
import "../cnx.css";

export const metadata = {
  title: "About Ahmad Local SEO Expert | Global Remote SEO & Digital Marketing",
  description: "Learn about Ahmad Local SEO Expert. Based in Multan, Pakistan, delivering high-impact SEO, web design, and digital marketing services to clients in USA, UK, Canada, Australia, and worldwide.",
  alternates: { canonical: "https://ahmad-local-seo-expert.vercel.app/about" },
};

export default function AboutPage() {
  const milestones = [
    { number: "150+", label: "Successful Global Campaigns" },
    { number: "5.0 ★", label: "Google Review Rating" },
    { number: "300%+", label: "Average Traffic Growth" },
    { number: "5+", label: "Countries Served (USA, UK, CA, AU, PK)" },
  ];
  const journey = [
    "Headquartered in Multan, Pakistan with global delivery capabilities",
    "Over 51 integrated service specializations spanning SEO, Design, Development & Paid Ads",
    "Direct client communication via Zoom, WhatsApp, and transparent dashboard tracking",
    "Proven track record ranking #1 in high-density competitive metropolitan markets",
  ];
  const pillars = [
    { title: "Data-Driven Precision", desc: "No guesswork or vanity metrics. Every SEO tactic, keyword map, and ad spend is calibrated against actual revenue and conversion data.", icon: <TrendingUp size={24} /> },
    { title: "100% White-Hat Standards", desc: "Strict adherence to Google Search Essentials and Helpful Content guidelines, ensuring your domain builds lasting, penalty-proof authority.", icon: <ShieldCheck size={24} /> },
    { title: "Full-Stack Technical Depth", desc: "Combining forensic SEO expertise with modern web engineering (Next.js, React, WordPress) so technical bottlenecks never stand in the way of ranking.", icon: <Code size={24} /> },
    { title: "Transparent Remote Delivery", desc: "Direct communication with senior specialists, scheduled overlap calls for US/UK/AU time zones, and clear bi-weekly sprint reporting.", icon: <Clock size={24} /> },
  ];
  const process = [
    ["Deep Local SEO Audit", "We analyze your current rankings, citations, GMB profile, and competitor landscape in Multan."],
    ["Keyword & Market Research", "Identify the highest-value local keywords your Multan customers are searching for."],
    ["On-Page & Technical Optimization", "Optimize your website structure, meta tags, and content for local search relevance."],
    ["Citation & Link Building", "Build authoritative local citations and earn backlinks from relevant Pakistani websites."],
    ["Ongoing Monitoring & Reporting", "Track rankings, traffic, and leads with transparent monthly reports and strategy adjustments."],
  ];
  return (
    <main className="cnx">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow"><Award size={15} style={{verticalAlign:"-2px"}} /> Dedicated SEO &amp; Digital Growth Partner</div>
            <h1>Bridging Local Precision with <em>Global Authority</em></h1>
            <p className="lead">Ahmad Local SEO Expert is an international digital agency headquartered in Multan, Pakistan. We empower ambitious local businesses, growing startups, and global enterprises to dominate search engines and scale inbound revenue.</p>
            <div style={{display:"flex",gap:14,flexWrap:"wrap",marginTop:32}}>
              <Link href="/services" className="btn-gold">Explore Our Services <ArrowRight size={18} /></Link>
              <Link href="/contact" className="btn-line" style={{color:"#fff",borderColor:"rgba(255,255,255,.5)"}}>Get in Touch</Link>
            </div>
          </div>
          <div className="panel">
            <div className="eyebrow">Headquarters &amp; Operations</div>
            <p style={{color:"rgba(255,255,255,.85)",lineHeight:1.75}}>We believe in 100% honesty about who we are and where we operate. We never use fake overseas addresses or pretend to have storefronts we do not own.</p>
            <ul className="tick" style={{color:"rgba(255,255,255,.9)"}}>
              <li><Phone size={18} color="#9cc8ff" /><a href="tel:+923196902479" style={{color:"#fff"}}>+92 319 6902479</a></li>
              <li><Mail size={18} color="#9cc8ff" />musk01615@gmail.com</li>
              <li><Globe size={18} color="#9cc8ff" />USA, UK, Canada, Australia, Pakistan</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="center"><div className="eyebrow">Our Journey</div>
          <h2>The Ahmad Local SEO Expert Story</h2>
          <p className="lead">Built in Multan, serving clients across Pakistan and internationally — every milestone shaped how we work today.</p></div>
          {journey.map((j,i)=>(
            <div className={i%2? "alt rev":"alt"} key={i}>
              <div className="visual">{String(i+1).padStart(2,"0")}</div>
              <div><div className="num">{String(i+1).padStart(2,"0")}</div><p className="lead" style={{fontSize:"1.15rem"}}>{j}</p></div>
            </div>))}
        </div>
      </section>

      <section className="dark">
        <div className="wrap grid2" style={{marginTop:0,alignItems:"center"}}>
          <div className="panel" style={{textAlign:"center",padding:"60px 34px"}}>
            <div style={{fontFamily:"'Fraunces',serif",fontSize:"2.2rem",color:"#fff"}}>Rana Ahmad</div>
            <p style={{color:"rgba(255,255,255,.75)"}}>Founded by Rana Ahmad</p>
          </div>
          <div>
            <div className="eyebrow">Message from the Founder</div>
            <h2>Why We Built Ahmad Local SEO Expert</h2>
            <p className="lead">Founded by Rana Ahmad, Ahmad Local SEO Expert was created with a straightforward mission: eliminate the empty promises, vanity metrics, and bloated retainers that plague the digital marketing industry.</p>
            <p className="lead" style={{marginTop:16}}>Operating from our office in Multan, Pakistan, we combine international technical SEO standards with hyper-targeted localized optimization for clients across the United States, United Kingdom, Canada, Australia, and Pakistan.</p>
          </div>
        </div>
      </section>

      <section className="white">
        <div className="wrap">
          <div className="center"><div className="eyebrow">What We Stand For</div>
          <h2>Our Core Values</h2>
          <p className="lead">We combine enterprise-level analytical rigour with the agility and responsiveness of a dedicated boutique partner.</p></div>
          <div className="grid4">
            {pillars.map((p,i)=>(<div className="card" key={i}><div className="icon">{p.icon}</div>
              <div className="num" style={{fontSize:"1.4rem",marginTop:12}}>{String(i+1).padStart(2,"0")}</div>
              <h3>{p.title}</h3><p>{p.desc}</p></div>))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="center"><div className="eyebrow">By The Numbers</div><h2>Our Achievements in Numbers</h2></div>
          <div className="grid4">
            {milestones.map((m,i)=>(<div key={i} style={{textAlign:"center"}}><div className="num">{m.number}</div><p style={{color:"var(--muted)",fontWeight:600}}>{m.label}</p></div>))}
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="center"><div className="eyebrow">How We Work</div><h2>Our Working Process</h2></div>
          <div className="grid3" style={{gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))"}}>
            {process.map((s,i)=>(<div className="card" key={i}><div className="num">{String(i+1).padStart(2,"0")}</div><h3>{s[0]}</h3><p>{s[1]}</p></div>))}
          </div>
        </div>
      </section>

      <section className="white">
        <div className="wrap">
          <div className="center"><div className="eyebrow">Our Work</div><h2>Portfolio &amp; Case Studies</h2></div>
          <div className="grid3">
            {portfolioProjects.filter(p=>p.featured).slice(0,3).map((p)=>(
              <div className="card" key={p.id}><div className="eyebrow">{p.category}</div>
              <h3>{p.title}</h3><p>{p.description}</p>
              <p style={{marginTop:12,color:"#1060D0",fontWeight:600}}>{p.results}</p></div>))}
          </div>
          <div className="center" style={{marginTop:36}}><Link href="/portfolio" className="btn-line">View Full Portfolio <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <GoogleReviews />

      <section className="dark">
        <div className="wrap center" style={{maxWidth:820}}>
          <div className="eyebrow">Get In Touch</div>
          <h2>Ready to Outrank Your Competitors?</h2>
          <p className="lead">Claim your complimentary preliminary SEO audit and discover the exact technical and local search opportunities waiting for your website.</p>
          <div style={{display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap",marginTop:32}}>
            <Link href="/seo-audit" className="btn-gold">Claim Free SEO Audit</Link>
            <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn-line" style={{color:"#fff",borderColor:"rgba(255,255,255,.5)"}}>Chat on WhatsApp</a>
            <Link href="/contact" className="btn-line" style={{color:"#fff",borderColor:"rgba(255,255,255,.5)"}}><Check size={16} /> Contact Form</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
