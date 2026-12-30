"use client";
import Link from "next/link";
import { useState } from "react";
import { Award, ArrowRight, TrendingUp, ShieldCheck, Search, MapPin, Phone, MessageSquare, Globe, Check, X, Star, BookOpen, Code } from "lucide-react";
import CountUp from "@/components/CountUp";
import GoogleReviews from "@/components/GoogleReviews";
import "./cnx.css";

export default function Home() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault(); setIsSubmitting(true);
    setTimeout(() => { setIsSubmitting(false); setSubmitSuccess(true); setFormState({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitSuccess(false), 4000); }, 1500);
  };
  const services = [
    {
      title: "Local SEO Services",
      desc: "Dominate Google Maps 3-Pack and regional searches with localized optimization.",
      path: "/services/local-seo",
      points: ["Google Maps 3-Pack Domination", "Local Schema Markup", "Local Citation Building"]
    },
    {
      title: "Google Business Profile Optimization",
      desc: "Get featured in the Google Maps Local 3-Pack. Complete audit and ongoing optimization for higher GMB rankings.",
      path: "/services/google-business-profile",
      points: ["GMB Profile Audit", "Review Acquisition Strategy", "Google Maps Spam Fighting"]
    },
    {
      title: "Organic SEO Services",
      desc: "Comprehensive organic search engine optimization to build long-term traffic and topical authority.",
      path: "/services/seo",
      points: ["Topical Map Architecture", "Competitor Keyword Gap", "Intent-Based Content"]
    },
    {
      title: "Technical SEO Audits & Fixes",
      desc: "Speed up your site, fix crawl errors, and optimize mobile responsiveness to improve Google crawling and user experience.",
      path: "/services/technical-seo",
      points: ["Page Speed & Core Web Vitals", "Sitemap & Robots.txt Tuning", "Indexation Issue Resolutions"]
    },
    {
      title: "Custom Web Design & UI/UX",
      desc: "Modern, high-converting digital interfaces engineered for speed and aesthetic authority.",
      path: "/services/web-design",
      points: ["Mobile-First UX", "Conversion Rate Optimization", "Clean Typography & Layouts"]
    },
    {
      title: "Custom Web Development",
      desc: "Scalable, secure Next.js and WordPress websites engineered for rapid performance and flawless SEO.",
      path: "/services/web-development",
      points: ["Next.js & React Full-Stack", "Custom WordPress Development", "Sub-Second Load Times"]
    }
  ];

  const caseStudies = [
    {
      niche: "Real Estate Agency in Multan",
      growth: "310% Increase in Leads",
      before: "Ranked Page 4 for key terms",
      after: "Ranked #1 for 'Best apartments in Multan'",
      keywords: ["buy property multan (#1)", "multan real estate agency (#2)"],
      description: "Implemented deep local landing pages, schema setup, and local directory listings to dominate local property searches."
    },
    {
      niche: "Private Dental Clinic",
      growth: "240% Growth in Calls",
      before: "Google Maps visibility was under 15%",
      after: "Top 3 Local Pack for all dentist searches",
      keywords: ["best dentist in multan (#1)", "dental clinic multan (#1)"],
      description: "Optimized GMB profile structure, resolved duplicate listing issues, and executed a targeted review campaign."
    }
  ];

  const blogPosts = [
    {
      title: "What Is Local SEO? A Beginner's Guide to Ranking in Google Maps",
      desc: "Learn what local SEO is, how it works, and why every business needs Google Maps optimization to attract customers.",
      date: "August 20, 2026",
      readTime: "8 min read",
      path: "/blog/what-is-local-seo",
      image: "/blog/what-is-local-seo.svg"
    },
    {
      title: "How to Optimize Your Google Business Profile for Local SEO",
      desc: "Step-by-step blueprint to optimize your Google Business Profile to rank in the coveted Local 3-Pack.",
      date: "August 18, 2026",
      readTime: "7 min read",
      path: "/blog/google-business-profile-optimization",
      image: "/blog/google-business-profile-optimization.svg"
    },
    {
      title: "What Are Backlinks and Why Are They Important for SEO?",
      desc: "Understand how backlinks build domain authority, drive referral traffic, and improve Google rankings.",
      date: "August 15, 2026",
      readTime: "6 min read",
      path: "/blog/what-are-backlinks",
      image: "/blog/what-are-backlinks.svg"
    }
  ];

  /* Stat items with count-up values */
  const stats = [
    { value: "200+", label: "Multan GMB Listings Ranked" },
    { value: "98%",  label: "Success Retention Rate" },
    { value: "5M+",  label: "Organic Impressions Driven" },
    { value: "7+ Years", label: "Search Marketing Experience" },
  ];

  const challenges = [
    { q: "\u201CMy business does not show on Google Maps\u201D", a: "Customers in Multan search nearby, but your listing is buried below competitors in the Local Pack." },
    { q: "\u201CMy website gets zero traffic from Google\u201D", a: "Your website is invisible in search results while competitors take the calls and enquiries." },
    { q: "\u201CI am spending on marketing but seeing no leads\u201D", a: "Budget goes out every month, but rankings, calls and revenue do not move." },
  ];
  const audiences = [
    "Local service businesses in Multan that live on calls and walk-in customers",
    "Clinics, real estate and professional services competing in the Google Maps 3-Pack",
    "Ecommerce and WordPress/Next.js websites that need technical SEO foundations",
    "Businesses across Pakistan, and clients in the USA, UK, Canada and Australia",
  ];
  const why = [
    "Certified SEO Expert — Google & Semrush Accredited",
    "200%+ organic growth as the average client result",
    "Local SEO, Google Business Profile and technical SEO under one roof",
    "Direct communication on WhatsApp, Zoom and transparent reporting",
    "Headquartered in Multan, Pakistan, with global delivery",
  ];
  const compare = [
    ["Local SEO & Google Maps expertise", true, false],
    ["Google Business Profile optimization", true, false],
    ["Technical SEO audits & fixes", true, false],
    ["Web design & development included", true, false],
    ["Transparent monthly reporting", true, false],
    ["No recruitment or training cost", true, false],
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
      <section className="hero" id="home">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow"><Award size={15} style={{verticalAlign:"-2px"}} /> Certified Google SEO Expert in Multan</div>
            <h1>Local SEO Expert in Multan – Dominate Your Market with <em>Precision SEO</em></h1>
            <p className="lead">Double your organic leads and traffic. I help local businesses in Multan and across Pakistan rank on the first page of Google through professional Local SEO services and Google Business Profile optimization.</p>
            <div style={{display:"flex",gap:14,flexWrap:"wrap",marginTop:32}}>
              <Link href="/seo-audit" className="btn-gold">Get Your Free SEO Audit <ArrowRight size={18} /></Link>
              <a href="https://wa.me/923196902479" target="_blank" rel="noopener noreferrer" className="btn-line" style={{color:"#fff",borderColor:"rgba(255,255,255,.5)"}}><MessageSquare size={18} /> Chat on WhatsApp Now</a>
            </div>
            <div style={{display:"flex",gap:34,marginTop:42,flexWrap:"wrap"}}>
              <div style={{display:"flex",gap:10,alignItems:"center"}}><ShieldCheck size={28} color="#9cc8ff" /><div><strong style={{display:"block",color:"#fff"}}>Certified SEO Expert</strong><span style={{fontSize:".85rem",color:"rgba(255,255,255,.75)"}}>Google &amp; Semrush Accredited</span></div></div>
              <div style={{display:"flex",gap:10,alignItems:"center"}}><TrendingUp size={28} color="#9cc8ff" /><div><strong style={{display:"block",color:"#fff"}}>200%+ Organic Growth</strong><span style={{fontSize:".85rem",color:"rgba(255,255,255,.75)"}}>Average Client Result</span></div></div>
            </div>
          </div>
          <div className="panel">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
              <div><span style={{fontSize:".75rem",textTransform:"uppercase",letterSpacing:1,color:"rgba(255,255,255,.6)"}}>Google Rank Performance</span><h3 style={{color:"#fff",margin:"4px 0 0",fontSize:"1.4rem"}}>Local Rank Tracker</h3></div>
              <span style={{background:"rgba(16,96,208,.2)",color:"#9cc8ff",padding:"5px 12px",borderRadius:8,fontSize:".8rem",fontWeight:700}}>Multan, PK</span>
            </div>
            <div className="bars">{[35,65,110,155].map((h,i)=>(<div key={i} className={i===3?"bar hot":"bar"} style={{height:h}} />))}</div>
            <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:20}}>
              <span style={{border:"1px solid rgba(255,255,255,.3)",borderRadius:100,padding:"6px 12px",fontSize:".78rem"}}>SEO Expert in Multan <strong style={{color:"#9cc8ff"}}>#1</strong></span>
              <span style={{border:"1px solid rgba(255,255,255,.3)",borderRadius:100,padding:"6px 12px",fontSize:".78rem"}}>Local SEO Pakistan <strong style={{color:"#9cc8ff"}}>#1</strong></span>
            </div>
          </div>
        </div>
      </section>

      <section id="services">
        <div className="wrap">
          <div className="center"><div className="eyebrow">Our SEO Expertise</div>
          <h2>Our Proficiency in Local SEO &amp; Online Marketing</h2>
          <p className="lead">Ahmad Local SEO Expert brings together SEO expertise, data-driven strategy and technical execution — helping businesses in Multan and across Pakistan grow online and turn visibility into measurable revenue.</p></div>
          <div className="grid3">
            {services.map((s,i)=>(
              <div className="card" key={i}>
                <div className="icon">{i%2? <Code size={24}/> : <Search size={24}/>}</div>
                <h3>{s.title}</h3><p>{s.desc}</p>
                <ul className="tick">{s.points.map((pt,j)=>(<li key={j}><Check size={16} color="#1060D0" />{pt}</li>))}</ul>
                <Link href={s.path} style={{color:"#1060D0",fontWeight:700,textDecoration:"none"}}>Learn More <ArrowRight size={15} style={{verticalAlign:"-2px"}} /></Link>
              </div>))}
          </div>
          <div className="center" style={{marginTop:40}}><Link href="/services/local-seo-multan" className="btn-line">Local SEO Expert in Multan <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="center"><div className="eyebrow">The Problem</div>
          <h2>We Solve Your Biggest Local SEO Challenges</h2>
          <p className="lead">Every business struggles with different online challenges. Here is how we address the most common roadblocks our clients face before partnering with us.</p></div>
          <div className="grid3">{challenges.map((c,i)=>(<div className="card" key={i}><h3>{c.q}</h3><p>{c.a}</p></div>))}</div>
        </div>
      </section>

      <section className="white">
        <div className="wrap">
          <div className="eyebrow">Premium SEO Agency</div>
          <h2>Pakistan&apos;s Growth-Focused Local SEO Agency</h2>
          <p className="lead"><em>Where Brands Meet Growth.</em> Ahmad Local SEO Expert is headquartered in Multan, Pakistan, with global delivery capabilities — over 51 integrated service specializations spanning SEO, design, development &amp; paid ads.</p>
          <p className="lead" style={{marginTop:16}}>Direct client communication via Zoom, WhatsApp and transparent dashboard tracking, with a proven track record ranking #1 in high-density competitive metropolitan markets.</p>
          <div className="grid4">
            {stats.map((s,i)=>(<div key={i} style={{textAlign:"center"}}><div className="num"><CountUp value={s.value} duration={1800} /></div><p style={{color:"var(--muted)",fontWeight:600}}>{s.label}</p></div>))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="center"><div className="eyebrow">What We Do</div>
          <h2>Local SEO Services That Drive Real Business Results</h2>
          <p className="lead">Every service we offer is tied to one outcome: growth — more rankings, more calls, more enquiries.</p></div>
          {services.slice(0,5).map((s,i)=>(
            <div className={i%2? "alt rev":"alt"} key={i}>
              <div className="visual">{String(i+1).padStart(2,"0")}</div>
              <div><h3 style={{fontSize:"1.7rem",margin:"0 0 12px"}}>{s.title}</h3><p className="lead">{s.desc}</p>
              <ul className="tick">{s.points.map((pt,j)=>(<li key={j}><Check size={16} color="#1060D0" />{pt}</li>))}</ul>
              <Link href={s.path} className="btn-line">Explore Service <ArrowRight size={16} /></Link></div>
            </div>))}
        </div>
      </section>

      <section className="white">
        <div className="wrap grid2" style={{marginTop:0}}>
          <div><div className="eyebrow">Who We Work With</div><h2>Built for Businesses That Depend on Local Customers</h2>
            <ul className="tick">{audiences.map((a,i)=>(<li key={i}><Check size={18} color="#1060D0" />{a}</li>))}</ul></div>
          <div><div className="eyebrow">Why Choose Us</div><h2>Why Businesses in Pakistan Choose Ahmad Local SEO Expert</h2>
            <ul className="tick">{why.map((a,i)=>(<li key={i}><Star size={18} color="#1060D0" />{a}</li>))}</ul></div>
        </div>
      </section>

      <section className="white">
        <div className="wrap">
          <div className="center"><div className="eyebrow">The Comparison</div>
          <h2>Premium SEO Agency vs. Managing SEO In-House</h2></div>
          <table><thead><tr><th>Factor</th><th>Ahmad Local SEO Expert</th><th>In-House / DIY</th></tr></thead>
          <tbody>{compare.map((r,i)=>(<tr key={i}><td><strong>{r[0]}</strong></td><td className="check"><Check size={17} style={{verticalAlign:"-3px"}} /> Yes</td><td className="cross"><X size={17} style={{verticalAlign:"-3px"}} /> No</td></tr>))}</tbody></table>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="center"><div className="eyebrow">How We Work</div><h2>Our Working Process</h2>
          <p className="lead">A proven 5-step framework to take your Multan business from invisible to #1 on Google.</p></div>
          <div className="grid3" style={{gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))"}}>
            {process.map((s,i)=>(<div className="card" key={i}><div className="num">{String(i+1).padStart(2,"0")}</div><h3>{s[0]}</h3><p>{s[1]}</p></div>))}
          </div>
        </div>
      </section>

      <section style={{padding:"70px 0"}}>
        <div className="wrap">
          <div style={{background:"linear-gradient(135deg,#003060,#1060D0)",borderRadius:26,padding:"48px 44px",display:"flex",gap:30,alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",boxShadow:"0 20px 50px rgba(0,48,96,.18)"}}>
            <div style={{maxWidth:680}}>
              <div className="eyebrow" style={{color:"#9cc8ff"}}>Start Free</div>
              <h2 style={{color:"#fff",margin:"0 0 12px"}}>Not Sure Where You Stand on Google? Get a Free SEO Audit First</h2>
              <p style={{color:"rgba(255,255,255,.85)",lineHeight:1.75,margin:0}}>Before you pay anything, see exactly what is holding your rankings back — keyword rankings, page speed, technical SEO health and your Google Business Profile, checked in one free report.</p>
            </div>
            <Link href="/seo-audit" className="btn-gold" style={{flexShrink:0}}>Claim Your Free SEO Audit <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="white">
        <div className="wrap">
          <div className="center"><div className="eyebrow">Proven SEO Results</div>
          <h2>Client Success Stories &amp; Case Studies</h2>
          <p className="lead">See how we optimize local and international businesses to capture top Google rankings.</p></div>
          <div className="grid2">
            {caseStudies.map((c,i)=>(<div className="card" key={i}>
              <div className="eyebrow">{c.niche}</div>
              <div style={{fontSize:".75rem",fontWeight:800,letterSpacing:1.5,textTransform:"uppercase",color:"var(--muted)"}}>Result</div>
              <h3 style={{fontSize:"1.8rem",color:"#1060D0",margin:"4px 0 10px"}}>{c.growth}</h3><p>{c.description}</p>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginTop:18}}>
                <div style={{background:"rgba(0,48,96,.04)",borderRadius:14,padding:"14px 16px"}}><div style={{fontSize:".72rem",fontWeight:800,letterSpacing:1.2,textTransform:"uppercase",color:"var(--muted)",marginBottom:5}}>Before</div><strong style={{color:"#003060"}}>{c.before}</strong></div>
                <div style={{background:"rgba(16,96,208,.08)",borderRadius:14,padding:"14px 16px"}}><div style={{fontSize:".72rem",fontWeight:800,letterSpacing:1.2,textTransform:"uppercase",color:"#1060D0",marginBottom:5}}>After</div><strong style={{color:"#003060"}}>{c.after}</strong></div>
              </div>
              <div style={{fontSize:".72rem",fontWeight:800,letterSpacing:1.2,textTransform:"uppercase",color:"var(--muted)",marginTop:18}}>Keywords Ranked</div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:14}}>{c.keywords.map((k,j)=>(<span key={j} style={{background:"rgba(16,96,208,.08)",borderRadius:100,padding:"5px 12px",fontSize:".78rem"}}>{k}</span>))}</div>
            </div>))}
          </div>
          <div className="center" style={{marginTop:36}}><Link href="/case-studies" className="btn-line">View All Case Studies &amp; Results <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <GoogleReviews isDark={true} />

      <section>
        <div className="wrap">
          <div className="center"><div className="eyebrow">SEO Resources</div><h2>Latest Local SEO Insights</h2></div>
          <div className="grid3">{blogPosts.map((b,i)=>(<div className="card" key={i}>
            <img src={b.image} alt={b.title} loading="lazy" style={{width:"100%",height:"190px",objectFit:"cover",borderRadius:"14px",display:"block",marginBottom:"18px"}} />
            <div style={{fontSize:".8rem",color:"var(--muted)"}}>{b.date} · {b.readTime}</div>
            <h3>{b.title}</h3><p>{b.desc}</p>
            <Link href={b.path} style={{color:"#1060D0",fontWeight:700,textDecoration:"none"}}><BookOpen size={15} style={{verticalAlign:"-2px"}} /> Read Full Article</Link>
          </div>))}</div>
        </div>
      </section>

      <section className="dark" id="contact">
        <div className="wrap grid2" style={{marginTop:0,alignItems:"start"}}>
          <div><div className="eyebrow">Get In Touch</div>
            <h2>Claim Your Free SEO Audit Consultation</h2>
            <p className="lead">Fill out the form with details of your Multan-based website. I will manually review your site speed, keyword rankings, and GMB listing setup to provide a free actionable growth roadmap.</p>
            <ul className="tick" style={{color:"rgba(255,255,255,.85)"}}>
              <li><Phone size={18} color="#9cc8ff" /><a href="tel:+923196902479" style={{color:"#fff"}}>+92 319 6902479</a></li>
              <li><MapPin size={18} color="#9cc8ff" />Multan, Punjab, Pakistan &amp; Globally</li>
              <li><Globe size={18} color="#9cc8ff" />High-Performing Local SEO Services in Pakistan</li>
            </ul>
          </div>
          <form className="form" onSubmit={handleSubmit}>
            {submitSuccess ? <p style={{color:"#1060D0",fontWeight:700}}>Thank you! Your request has been received. We will contact you shortly.</p> : (<>
            <input required placeholder="Name" value={formState.name} onChange={(e)=>setFormState({...formState,name:e.target.value})} />
            <input required type="email" placeholder="Email" value={formState.email} onChange={(e)=>setFormState({...formState,email:e.target.value})} />
            <textarea required rows={4} placeholder="Describe your business and website URL" value={formState.message} onChange={(e)=>setFormState({...formState,message:e.target.value})} />
            <button type="submit" className="btn-gold" style={{width:"100%",justifyContent:"center",cursor:"pointer"}} disabled={isSubmitting}>{isSubmitting? "Sending..." : "Send Message"}</button></>)}
          </form>
        </div>
      </section>
    </main>
  );
}
