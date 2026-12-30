// Ahmad Local SEO Expert - Complete Service Data & 51-Service Master Mapping

export const serviceCategories = [
  {
    id: "seo-local-seo",
    title: "SEO & Local SEO Services",
    subtitle: "Dominate Google Maps 3-Pack, organic search rankings, and regional SERPs.",
    description: "Data-driven search engine optimization, Google Business Profile management, and technical audit services crafted to capture high-intent international and local buyers.",
    iconName: "Search",
    services: [
      { slug: "local-seo", title: "Local SEO Services", shortDesc: "Dominate Google Maps 3-pack and regional searches with localized optimization." },
      { slug: "google-business-profile", title: "Google Business Profile Optimization", shortDesc: "Audit, verify, rank, and manage your Google Business Profile for maximum local calls." },
      { slug: "seo", title: "SEO Services", shortDesc: "Comprehensive organic search engine optimization to build long-term traffic and topical authority." },
      { slug: "technical-seo", title: "Technical SEO", shortDesc: "Fix crawl errors, optimize Core Web Vitals, mobile-first indexation, and structured schema." },
      { slug: "seo-audit", title: "SEO Audit & Analysis", shortDesc: "Full diagnostic health checks covering on-page, local pack, competitors, and technical architecture." },
      { slug: "on-page-seo", title: "On-Page SEO", shortDesc: "Meticulous content optimization, meta data tuning, internal link architecture, and search intent alignment." },
      { slug: "local-citations", title: "Local Citations & Link Building", shortDesc: "High-authority NAP directory listings, citation cleanup, and targeted local backlink acquisition." },
      { slug: "seo-consulting", title: "SEO Consulting & Strategy", shortDesc: "Executive-level organic search consulting, competitor roadmaps, and international expansion guidance." },
    ]
  },
  {
    id: "web-design",
    title: "Web Design Services",
    subtitle: "Modern, high-converting digital interfaces engineered for speed and aesthetic authority.",
    description: "Custom UI/UX website designs that blend visual elegance, responsive architecture, and conversion rate optimization to turn casual visitors into loyal customers.",
    iconName: "Palette",
    services: [
      { slug: "web-design", title: "Web Design & UI/UX", shortDesc: "Custom, responsive corporate and business websites designed to elevate your brand presence." },
      { slug: "wordpress-web-design", title: "WordPress Web Design & Redesign", shortDesc: "Custom Elementor, Gutenberg, and block-based WordPress designs engineered for lead conversion." },
      { slug: "ecommerce-web-design", title: "E-commerce Web Design", shortDesc: "High-converting online store storefronts for Shopify, WooCommerce, and custom brands." },
      { slug: "landing-page-design", title: "Landing Page Design", shortDesc: "Persuasive, ultra-fast landing pages engineered specifically for Google Ads and paid social campaigns." },
      { slug: "responsive-web-design", title: "Responsive Web Design", shortDesc: "Fluid, mobile-first web designs that deliver frictionless experiences across desktop, tablet, and mobile." },
    ]
  },
  {
    id: "web-development",
    title: "Web Development Services",
    subtitle: "Robust, scalable, and ultra-fast web applications built on modern frameworks.",
    description: "From custom WordPress architectures to Next.js full-stack implementations, we code secure, SEO-optimized web platforms that scale effortlessly.",
    iconName: "Code",
    services: [
      { slug: "web-development", title: "Custom Web Development", shortDesc: "Bespoke web applications built with Next.js, React, Node.js, and modern high-performance stacks." },
      { slug: "wordpress-development", title: "WordPress Development", shortDesc: "Clean, fast PHP & headless WordPress themes, custom plugin integrations, and database tuning." },
      { slug: "ecommerce-development", title: "E-commerce Development", shortDesc: "Scalable WooCommerce and custom eCommerce architectures with secure payment gateways and inventory sync." },
      { slug: "website-maintenance", title: "Website Maintenance & Support", shortDesc: "24/7 security monitoring, daily backups, speed audits, plugin updates, and emergency troubleshooting." },
    ]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Advertising",
    subtitle: "Performance-driven advertising campaigns that deliver measurable ROI and qualified leads.",
    description: "Integrated multi-channel digital marketing combining Google PPC, Meta advertising, targeted lead generation, and social media growth to scale your revenue.",
    iconName: "TrendingUp",
    services: [
      { slug: "digital-marketing", title: "Digital Marketing Strategy", shortDesc: "Omnichannel digital marketing strategies designed to acquire customers and compound revenue." },
      { slug: "google-ads", title: "Google Ads Management", shortDesc: "Laser-focused Search, Performance Max, and Remarketing campaigns delivering low CPA and high ROAS." },
      { slug: "meta-ads", title: "Meta Ads Management", shortDesc: "High-converting Facebook & Instagram ad funnels leveraging custom audiences and creative testing." },
      { slug: "social-media-marketing", title: "Social Media Marketing", shortDesc: "Strategic brand building, content distribution, and audience engagement across top social channels." },
      { slug: "lead-generation", title: "Lead Generation & Campaign Management", shortDesc: "End-to-end B2B and B2C inbound lead generation pipelines with CRM tracking and conversion analytics." },
    ]
  }
];

export const allServices = [
  // ─── 1. LOCAL SEO ──────────────────────────────────────────────
  {
    slug: "local-seo",
    category: "seo-local-seo",
    title: "Local SEO Services",
    heroBadge: "Google Maps & Local 3-Pack Authority",
    metaTitle: "Local SEO Services | Google Maps 3-Pack Ranking",
    metaDescription: "Professional Local SEO services by Ahmad Local SEO Expert. Dominate local search, rank in Google Maps 3-Pack, and attract high-converting nearby customers.",
    shortDesc: "Dominate Google Maps 3-pack and regional searches with localized optimization.",
    headline: "Attract Ready-to-Buy Local Customers & Dominate Google Maps",
    subheadline: "We engineer hyper-localized search engine optimization strategies that place your business directly in front of nearby customers when they are ready to purchase.",
    mappedServices: [
      "Local SEO Services",
      "Google Maps SEO",
      "Local Keyword Research",
      "Local Search Optimization",
      "Local Competitor Analysis"
    ],
    technicalComponents: [
      "Local Schema Markup (LocalBusiness, GeoCoordinates)",
      "Local Pack Rank Tracking",
      "NAP Consistency Auditing",
      "Localized Content Siloing"
    ],
    benefits: [
      "Rank in the coveted Google Maps Local 3-Pack for high-intent keywords",
      "Increase inbound phone calls, direction requests, and walk-in foot traffic",
      "Outrank local competitors across your target service radius and suburbs",
      "Build verified localized trust through authoritative regional citations",
      "Capture hyper-local mobile searches with near me search optimization",
      "Measurable month-over-month ROI with transparent ranking and lead reporting"
    ],
    process: [
      { step: "01", title: "Local Market & Competitor Audit", desc: "We analyze your existing local visibility, competitor geogrids, citation health, and keyword search intent." },
      { step: "02", title: "On-Page & Local Schema Setup", desc: "We implement structured LocalBusiness schema, localized landing pages, geo-tags, and optimized meta assets." },
      { step: "03", title: "Citation Building & Cleanup", desc: "We submit your exact NAP to high-tier industry directories and fix inconsistent legacy citations." },
      { step: "04", title: "Geogrid Tracking & Scaling", desc: "We monitor rank radius expansion across a 5-15 mile grid, refining signals to maximize local capture." }
    ],
    faqs: [
      { q: "What is Local SEO and why does my business need it?", a: "Local SEO focuses on optimizing your digital presence to rank for geographically-constrained searches like 'plumber near me' or 'digital agency Multan'. Over 46% of all Google searches have local intent, making local visibility crucial for customer acquisition." },
      { q: "How long does it take to see results in Google Maps?", a: "Most local businesses begin seeing noticeable rank improvements and call volume increases within 60 to 90 days of implementing our complete on-page, citation, and profile optimization strategy." },
      { q: "Do you work with businesses outside of Pakistan?", a: "Yes! While based in Pakistan, Ahmad Local SEO Expert provides remote international SEO services to clients across the USA, UK, Canada, Australia, and worldwide." }
    ]
  },

  // ─── 2. GOOGLE BUSINESS PROFILE ────────────────────────────────
  {
    slug: "google-business-profile",
    category: "seo-local-seo",
    title: "Google Business Profile Optimization",
    heroBadge: "Google Maps Optimization & Reputation",
    metaTitle: "Google Business Profile Optimization & Management",
    metaDescription: "Expert Google Business Profile (GBP) optimization and management services. Boost Google Maps ranking, acquire 5-star reviews, and fight spam listings.",
    shortDesc: "Audit, verify, rank, and manage your Google Business Profile for maximum local calls.",
    headline: "Transform Your Google Business Profile Into a 24/7 Lead Machine",
    subheadline: "Maximize your profile completeness, primary category weighting, review velocity, and weekly engagement to capture top Google Maps placement.",
    mappedServices: [
      "Google Business Profile Optimization",
      "Google Business Profile Management",
      "Review Management",
      "Google Maps SEO"
    ],
    technicalComponents: [
      "Primary & Secondary Category Optimization",
      "Geo-tagged Photo Upload Workflows",
      "Review Schema & Sentiment Management",
      "Google Maps Spam Listing Removal"
    ],
    benefits: [
      "Higher placement in Google Maps search and desktop Knowledge Panels",
      "Systematic 5-star review acquisition strategies that build client trust",
      "Weekly post updates, product cataloging, and Q&A optimization",
      "Spam fighting to remove fraudulent competitors clogging your local radius",
      "Optimized primary and secondary categories to capture maximum search query volume",
      "Direct conversion triggers: click-to-call, direction requests, and message booking"
    ],
    process: [
      { step: "01", title: "Profile Diagnostic Audit", desc: "We review categories, opening hours, attributes, services, photos, and competitor benchmarks." },
      { step: "02", title: "Optimization & Asset Enhancement", desc: "We optimize descriptions, secondary categories, service menus, and upload geo-rich high-res visuals." },
      { step: "03", title: "Review Velocity Protocol", desc: "We implement review acquisition workflows and craft keyword-rich professional review replies." },
      { step: "04", title: "Ongoing Weekly Management", desc: "We publish weekly Google Posts, monitor Q&A sections, fight spam competitors, and track metrics." }
    ],
    faqs: [
      { q: "What is Google Business Profile optimization?", a: "Google Business Profile optimization is the setup and improvement of your free Google listing: correct primary and secondary categories, services, description, photos, hours and attributes, so Google can match your business to relevant local searches and Maps results. Management is the ongoing part: weekly posts, Q&A monitoring, review replies and spam fighting." },
      { q: "How much does GBP management cost?", a: "At Ahmad Local SEO Expert, Google Business Profile optimization and management are included in monthly local SEO packages starting at $149 per month, with Standard at $299 and Premium at $499 and no setup fee. Full details are on the Packages page (/packages)." },
      { q: "Why is primary category selection so critical for GBP?", a: "Your primary category is the single strongest ranking signal in Google's local algorithm. Choosing the exact category that matches user intent often results in an immediate visibility spike." },
      { q: "How do you help get more 5-star Google reviews?", a: "We provide proven review request templates, direct short-link QR codes, and SMS/email workflows that make it effortless for your satisfied customers to leave glowing feedback." }
    ]
  },

  // ─── 3. ORGANIC SEO SERVICES ───────────────────────────────────
  {
    slug: "seo",
    category: "seo-local-seo",
    title: "Comprehensive SEO Services",
    heroBadge: "Topical Authority & Organic Search Growth",
    metaTitle: "Professional SEO Services | Organic Growth Experts",
    metaDescription: "Drive predictable, compounding organic search traffic with comprehensive SEO services by Ahmad Local SEO Expert. Strategy, on-page, and authority building.",
    shortDesc: "Comprehensive organic search engine optimization to build long-term traffic and topical authority.",
    headline: "Compound Organic Search Traffic & Build Undisputed Topical Authority",
    subheadline: "We craft custom, end-to-end SEO roadmaps that turn search engines into your most profitable, reliable client acquisition channel.",
    mappedServices: [
      "SEO Services",
      "Technical SEO",
      "On-Page SEO",
      "SEO Consulting"
    ],
    technicalComponents: [
      "Topical Map Architecture",
      "Entity-Based Content Optimization",
      "Internal Link Weight Distribution",
      "Search Engine Helpful Content Guidelines Alignment"
    ],
    benefits: [
      "Rank for competitive commercial intent search queries in your industry",
      "Build long-term digital real estate that reduces dependency on paid ads",
      "Establish brand authority through deep, helpful, and comprehensive content hubs",
      "Improve site architecture to ensure seamless Googlebot crawlability",
      "Target international, national, or regional markets with precision",
      "Full transparency with detailed monthly keyword, traffic, and conversion reports"
    ],
    process: [
      { step: "01", title: "Keyword & Intent Architecture", desc: "We map high-converting transactional and informational keywords across your sales funnel." },
      { step: "02", title: "Technical Infrastructure Fixes", desc: "We resolve crawl anomalies, index bloat, schema errors, and Core Web Vitals bottlenecks." },
      { step: "03", title: "Content Creation & Optimization", desc: "We craft authoritative, helpful content that satisfies both search engines and human readers." },
      { step: "04", title: "Authority Growth & Scaling", desc: "We earn contextual backlinks, strengthen internal links, and continually expand your ranking footprint." }
    ],
    faqs: [
      { q: "How is organic SEO different from paid advertising?", a: "Paid ads stop delivering traffic the moment your ad budget is paused. Organic SEO builds permanent digital equity—rankings and traffic that continue generating leads month after month without paying for clicks." },
      { q: "What industries do you specialize in?", a: "We have proven experience working with local service providers, real estate firms, legal practices, clinics, digital agencies, SaaS companies, and global eCommerce stores." }
    ]
  },

  // ─── 4. TECHNICAL SEO ──────────────────────────────────────────
  {
    slug: "technical-seo",
    category: "seo-local-seo",
    title: "Technical SEO Services",
    heroBadge: "Core Web Vitals & Crawl Architecture",
    metaTitle: "Technical SEO Services | Speed, Schema & Crawl Optimization",
    metaDescription: "Resolve crawl errors, speed bottlenecks, Core Web Vitals, and indexing issues with technical SEO services by Ahmad Local SEO Expert.",
    shortDesc: "Fix crawl errors, optimize Core Web Vitals, mobile-first indexation, and structured schema.",
    headline: "Eliminate Crawl Roadblocks & Accelerate Search Engine Indexation",
    subheadline: "Search engines cannot rank what they cannot efficiently crawl, render, and understand. We optimize your website's core architecture from the server level up.",
    mappedServices: [
      "Technical SEO",
      "SEO Audit"
    ],
    technicalComponents: [
      "Core Web Vitals (LCP, INP, CLS) Tuning",
      "JSON-LD Schema Markup (Organization, Service, FAQ, Breadcrumb)",
      "Robots.txt & XML Sitemap Optimization",
      "Mobile-First Indexation Auditing",
      "Canonicalization & Duplicate Content Resolution"
    ],
    benefits: [
      "Sub-second page load times that improve conversions and search rankings",
      "Elimination of 404 errors, redirect loops, and crawl waste",
      "Rich snippet eligibility with advanced JSON-LD structured data",
      "Seamless mobile responsiveness aligned with Google's mobile-first index",
      "Optimized XML sitemaps ensuring new pages index within hours, not weeks",
      "Prevention of algorithmic penalties caused by thin or duplicate content"
    ],
    process: [
      { step: "01", title: "Deep Server & Crawl Audit", desc: "We run deep crawls via Screaming Frog and Google Search Console to detect all technical errors." },
      { step: "02", title: "Core Web Vitals Tuning", desc: "We optimize server response times, compress media, minify scripts, and stabilize layout shifts." },
      { step: "03", title: "Structured Schema Deployment", desc: "We inject clean, validated JSON-LD schema across your homepage, service pages, and articles." },
      { step: "04", title: "Index Verification & Monitoring", desc: "We submit clean sitemaps and configure ongoing Search Console monitoring for instant alerts." }
    ],
    faqs: [
      { q: "Why are Core Web Vitals important for SEO?", a: "Google uses Core Web Vitals (LCP, INP, CLS) as an official ranking signal. Sites that load instantly and provide smooth interactions rank higher and convert more visitors." },
      { q: "Can technical SEO fixes restore lost rankings?", a: "Yes! Resolving technical obstacles like broken canonical tags, noindex directives, or slow mobile rendering often results in swift ranking recovery." }
    ]
  },

  // ─── 5. SEO AUDIT & ANALYSIS ───────────────────────────────────
  {
    slug: "seo-audit",
    category: "seo-local-seo",
    title: "SEO Audit & Competitor Analysis",
    heroBadge: "Diagnostic Forensic SEO Auditing",
    metaTitle: "SEO Audit Services | Full Website Analysis",
    metaDescription: "Identify every barrier holding your website back. Get a forensic SEO audit covering technical architecture, on-page optimization, backlink quality, and competitor gaps.",
    shortDesc: "Full diagnostic health checks covering on-page, local pack, competitors, and technical architecture.",
    headline: "Uncover the Hidden Obstacles Preventing Your Website from Ranking #1",
    subheadline: "Stop guessing why your competitors outrank you. Receive a 360-degree forensic SEO audit complete with prioritized, step-by-step action items.",
    mappedServices: [
      "SEO Audit",
      "Local SEO Audit",
      "Local Competitor Analysis"
    ],
    technicalComponents: [
      "100+ Point Technical & On-Page Checklist",
      "Competitor Content & Backlink Gap Analysis",
      "Toxic Backlink & Spam Penalty Review",
      "Internal Linking Weight Distribution Analysis"
    ],
    benefits: [
      "Actionable, prioritized roadmap categorized by impact and implementation effort",
      "Complete clarity on technical vulnerabilities and ranking penalties",
      "Detailed competitor keyword gap analysis revealing lucrative untapped queries",
      "Local SEO audit highlighting Google Business Profile and citation weaknesses",
      "Page speed and mobile UX audit with exact developer-friendly recommendations",
      "Complimentary video walkthrough or consultation call explaining all findings"
    ],
    process: [
      { step: "01", title: "Comprehensive Data Gathering", desc: "We connect Google Analytics, Search Console, and run deep crawl diagnostics." },
      { step: "02", title: "Forensic Analysis", desc: "We manually audit content quality, schema markup, technical crawl paths, and backlink safety." },
      { step: "03", title: "Competitor Benchmarking", desc: "We dissect top 3 ranking competitors to reverse-engineer their backlink and content strategies." },
      { step: "04", title: "Executive Report & Roadmap", desc: "You receive an executive summary, prioritized action plan, and direct consultation." }
    ],
    faqs: [
      { q: "How much does your SEO audit cost?", a: "We offer both complimentary preliminary SEO audits and in-depth, forensic enterprise audits tailored to your business scale. Contact us for a free initial assessment." },
      { q: "Will you implement the fixes identified in the audit?", a: "Absolutely. We provide end-to-end implementation packages to execute all technical, content, and local SEO recommendations seamlessly." }
    ]
  },

  // ─── 6. ON-PAGE SEO ────────────────────────────────────────────
  {
    slug: "on-page-seo",
    category: "seo-local-seo",
    title: "On-Page SEO Optimization",
    heroBadge: "Content, Keywords & Schema Alignment",
    metaTitle: "On-Page SEO Services | Search Intent & Content Tuning",
    metaDescription: "Maximize keyword relevance and click-through rates with on-page SEO services by Ahmad Local SEO Expert. Content, metadata, headings, and schema optimization.",
    shortDesc: "Meticulous content optimization, meta data tuning, internal link architecture, and search intent alignment.",
    headline: "Align Your Content & Structure Perfectly With Search Intent",
    subheadline: "Turn your pages into high-converting ranking powerhouses by optimizing every heading, paragraph, image, and meta tag for maximum relevance.",
    mappedServices: [
      "On-Page SEO",
      "Local Search Optimization"
    ],
    technicalComponents: [
      "Search Intent Keyword Mapping",
      "Title Tag & Meta Description CTR Optimization",
      "Header Hierarchy (H1, H2, H3) Restructuring",
      "Internal Linking Silo Modeling",
      "Image Alt Text & Next-Gen Format Optimization"
    ],
    benefits: [
      "Higher search engine rankings for target transactional keywords",
      "Increased organic click-through rates (CTR) from compelling SERP titles and snippets",
      "Better user engagement, reduced bounce rates, and longer time on page",
      "Clear content hierarchy that establishes topical authority in your niche",
      "Structured data integration that enables Google rich snippet features",
      "Future-proof content aligned with Google's Helpful Content and E-E-A-T criteria"
    ],
    process: [
      { step: "01", title: "Search Intent Mapping", desc: "We analyze target search queries to verify whether users seek transactional, commercial, or informational solutions." },
      { step: "02", title: "Metadata & Snippet Crafting", desc: "We rewrite titles, descriptions, and OpenGraph tags to boost search impression click-through rates." },
      { step: "03", title: "Content Enrichment", desc: "We refine headings, embed relevant semantic entities, incorporate FAQs, and add clear visual callouts." },
      { step: "04", title: "Internal Link Siloing", desc: "We connect related articles and service hubs to pass PageRank efficiently throughout your domain." }
    ],
    faqs: [
      { q: "What is the difference between on-page SEO and technical SEO?", a: "On-page SEO focuses on user-facing elements like content, keywords, headings, and metadata. Technical SEO focuses on backend infrastructure like server speeds, crawlability, indexation, and code structure." }
    ]
  },

  // ─── 7. LOCAL CITATIONS & LINK BUILDING ────────────────────────
  {
    slug: "local-citations",
    category: "seo-local-seo",
    title: "Local Citations & Link Building",
    heroBadge: "NAP Consistency & Authority Backlinks",
    metaTitle: "Local Citations & Link Building Services | Ahmad Local SEO",
    metaDescription: "Build localized trust and authority with manual citation building, NAP consistency audits, and high-quality local backlink acquisition.",
    shortDesc: "High-authority NAP directory listings, citation cleanup, and targeted local backlink acquisition.",
    headline: "Build Rock-Solid Local Authority with Verified Directory Citations",
    subheadline: "Search engines demand proof that your business is legitimate and trustworthy. We build 100% manual, high-domain-authority citations and local backlinks.",
    mappedServices: [
      "Citation Building",
      "Local Link Building",
      "Local Competitor Analysis"
    ],
    technicalComponents: [
      "NAP (Name, Address, Phone) Exact Matching",
      "Duplicate Citation Suppression & Cleanup",
      "Tier-1 Regional & Niche Directory Submissions",
      "Local Geo-targeted Editorial Link Outreach"
    ],
    benefits: [
      "Consistent NAP signals that solidify your Google Maps 3-Pack rankings",
      "Submissions to top tier directories (Yelp, YellowPages, Bing Places, Apple Maps, etc.)",
      "Correction and removal of duplicate, outdated, or conflicting business details",
      "High-authority contextual backlinks that pass domain trust and referral traffic",
      "100% manual submissions with full login credentials provided upon completion",
      "Protection against algorithmic local ranking drops caused by NAP confusion"
    ],
    process: [
      { step: "01", title: "Citation Audit & Discovery", desc: "We identify all existing listings, inconsistent phone numbers, and address variations." },
      { step: "02", title: "Citation Cleanup", desc: "We claim, correct, or request deletion of incorrect and duplicate directory records." },
      { step: "03", title: "Tier-1 Directory Building", desc: "We manually submit your business to high-authority general, regional, and niche directories." },
      { step: "04", title: "Local Link Acquisition", desc: "We engage in outreach to local news, community portals, and relevant business sponsors." }
    ],
    faqs: [
      { q: "What does NAP consistency mean?", a: "NAP stands for Name, Address, and Phone Number. Having the exact same NAP details across every public directory is a fundamental trust signal for Google Maps ranking algorithms." }
    ]
  },

  // ─── 8. SEO CONSULTING ─────────────────────────────────────────
  {
    slug: "seo-consulting",
    category: "seo-local-seo",
    title: "SEO Consulting & Strategy",
    heroBadge: "Strategic Advisory & International Scaling",
    metaTitle: "SEO Consulting Services | Ahmad Local SEO Expert",
    metaDescription: "Strategic SEO consulting for growing businesses, startups, and international brands. Get direct guidance from Ahmad Local SEO Expert.",
    shortDesc: "Executive-level organic search consulting, competitor roadmaps, and international expansion guidance.",
    headline: "Strategic SEO Advisory to Navigate High-Stakes Growth & Algorithmic Shifts",
    subheadline: "Empower your in-house marketing team, CTO, or agency with senior-level organic search guidance, enterprise architecture planning, and international SEO roadmaps.",
    mappedServices: [
      "SEO Consulting",
      "SEO Services"
    ],
    technicalComponents: [
      "International SEO Architecture (hreflang, ccTLD vs subfolder)",
      "Algorithm Update Recovery & Mitigation",
      "Website Migration & Re-platforming Safeguards",
      "Enterprise Content Siloing & Governance"
    ],
    benefits: [
      "Direct 1-on-1 strategy sessions with Ahmad Local SEO Expert",
      "Custom quarterly SEO roadmaps tailored to your company's revenue targets",
      "Safe website migration consulting preventing catastrophic traffic drops",
      "International market expansion strategies (USA, UK, Canada, Australia, Pakistan)",
      "In-depth analysis and recovery planning following Google core algorithm updates",
      "Training and SOPs for your in-house content creators and developers"
    ],
    process: [
      { step: "01", title: "Discovery & Goal Setting", desc: "We review your business goals, target geographic markets, tech stack, and historical performance." },
      { step: "02", title: "Custom Strategic Roadmap", desc: "We deliver an actionable, milestone-based strategy document covering 3, 6, and 12 months." },
      { step: "03", title: "Bi-Weekly Advisory Calls", desc: "Regular strategy sessions to review implementation progress, unblock roadblocks, and review KPIs." },
      { step: "04", title: "Quarterly Performance Reviews", desc: "We reassess competitor movements, algorithmic shifts, and adjust tactics for maximum growth." }
    ],
    faqs: [
      { q: "Who is SEO consulting best suited for?", a: "Consulting is ideal for businesses with existing in-house developers or writers who need expert strategic direction, as well as companies planning site redesigns or international market expansion." }
    ]
  },

  // ─── 9. WEB DESIGN ─────────────────────────────────────────────
  {
    slug: "web-design",
    category: "web-design",
    title: "Web Design & UI/UX Design",
    heroBadge: "Bespoke Aesthetic Authority & Conversion UX",
    metaTitle: "Web Design & UI/UX Services | Ahmad Local SEO",
    metaDescription: "Professional web design and UI/UX services by Ahmad Local SEO Expert. Custom, responsive, and conversion-focused websites for international brands.",
    shortDesc: "Custom, responsive corporate and business websites designed to elevate your brand presence.",
    headline: "Modern, Conversion-Driven Web Design Engineered for Brand Authority",
    subheadline: "We design websites that not only look visually stunning but are systematically engineered to convert casual traffic into committed clients.",
    mappedServices: [
      "Web Design",
      "Business Website Design",
      "Custom Website Design",
      "UI/UX Design"
    ],
    technicalComponents: [
      "Figma Wireframing & Interactive Prototyping",
      "Design Systems & Component Libraries",
      "Conversion Rate Optimization (CRO) Heuristics",
      "WCAG Accessibility Compliance"
    ],
    benefits: [
      "Unique, brand-aligned visual design that stands out from template competitors",
      "Intuitive navigation and information architecture that minimizes user friction",
      "Mobile-first responsive layouts that display flawlessly across all screen sizes",
      "Strategic call-to-action placement designed to maximize lead conversion rates",
      "Fast-loading assets and optimized iconography for rapid visual rendering",
      "Full design ownership and clean asset handoff ready for development"
    ],
    process: [
      { step: "01", title: "Brand & Audience Discovery", desc: "We analyze your target audience, industry positioning, value proposition, and competitors." },
      { step: "02", title: "Wireframing & UX Flow", desc: "We map out the user journey, visual hierarchy, and wireframes to ensure effortless navigation." },
      { step: "03", title: "High-Fidelity UI Design", desc: "We craft polished visual mockups with your brand typography, colors, and imagery." },
      { step: "04", title: "Client Review & Finalization", desc: "We iterate based on your feedback and finalize pixel-perfect design files for implementation." }
    ],
    faqs: [
      { q: "What is the typical timeline for a custom website design?", a: "Most custom business website designs are completed within 2 to 4 weeks, depending on the number of unique page templates and feedback turnaround." }
    ]
  },

  // ─── 10. WORDPRESS WEB DESIGN ──────────────────────────────────
  {
    slug: "wordpress-web-design",
    category: "web-design",
    title: "WordPress Web Design & Redesign",
    heroBadge: "Scalable CMS Design & Conversion Redesign",
    metaTitle: "WordPress Web Design & Redesign Services | Ahmad Local SEO",
    metaDescription: "Transform your online presence with custom WordPress web design and website redesign services. Fast, easy to manage, and SEO-optimized.",
    shortDesc: "Custom Elementor, Gutenberg, and block-based WordPress designs engineered for lead conversion.",
    headline: "Custom WordPress Web Design Built for Easy Management & Growth",
    subheadline: "Say goodbye to clunky, slow WordPress templates. We craft clean, custom WordPress designs using lightweight builders and block editors that empower you to edit effortlessly.",
    mappedServices: [
      "WordPress Web Design",
      "Website Redesign"
    ],
    technicalComponents: [
      "Gutenberg / Elementor Custom Block Architecture",
      "Clean Template Hierarchy & Child Theme Structure",
      "SEO-Ready On-Page Layouts (H-tags, Schema Hooks)",
      "Zero-Bloat Plugin Selection"
    ],
    benefits: [
      "100% manageable content: easily update text, images, and blogs without coding",
      "Complete visual redesign that modernizes outdated legacy websites",
      "Preservation of existing SEO rankings and URL structures during redesigns",
      "Built-in lead capture forms, WhatsApp integration, and click-to-call triggers",
      "Optimized theme architecture ensuring fast load times on all hosting platforms",
      "Complimentary client training session with recorded video walkthroughs"
    ],
    process: [
      { step: "01", title: "Audit of Existing Website", desc: "We assess current content, ranking URLs, and design deficiencies of your existing site." },
      { step: "02", title: "Custom WordPress Mockup", desc: "We design modern, responsive page templates tailored to your brand identity." },
      { step: "03", title: "Development & Staging", desc: "We build the site on a private staging server without disrupting your live business." },
      { step: "04", title: "Safe Migration & Launch", desc: "We set up 301 redirects, test all forms, configure caching, and launch smoothly." }
    ],
    faqs: [
      { q: "Will redesigning my website hurt my existing Google rankings?", a: "Not with our safe redesign protocol! We map all existing URLs, set up permanent 301 redirects for modified paths, preserve meta data, and safeguard your search rankings." }
    ]
  },

  // ─── 11. E-COMMERCE WEB DESIGN ─────────────────────────────────
  {
    slug: "ecommerce-web-design",
    category: "web-design",
    title: "E-commerce Web Design",
    heroBadge: "Storefront UX & Checkout Conversion",
    metaTitle: "E-commerce Web Design Services | Ahmad Local SEO",
    metaDescription: "Boost your online sales with custom e-commerce web design services by Ahmad Local SEO Expert. Optimized for Shopify, WooCommerce, and custom stores.",
    shortDesc: "High-converting online store storefronts for Shopify, WooCommerce, and custom brands.",
    headline: "Design High-Converting Storefronts That Turn Browsers Into Buyers",
    subheadline: "E-commerce success demands more than just adding products. We design friction-free shopping journeys, trust-building product pages, and streamlined checkouts.",
    mappedServices: [
      "E-commerce Web Design",
      "Web Design"
    ],
    technicalComponents: [
      "Product Page CRO (Trust Badges, Reviews, Sticky Add-to-Cart)",
      "One-Page & Frictionless Checkout Layouts",
      "Advanced Filtering & Faceted Navigation UX",
      "Mobile-Optimized Cart & Payment Flow"
    ],
    benefits: [
      "Visually stunning storefronts that highlight your products with clarity",
      "Mobile-optimized shopping experiences that capture over 70% of eCommerce buyers",
      "Streamlined cart and checkout designs that drastically reduce cart abandonment",
      "Integrated trust signals: secure payment badges, verified reviews, and guarantees",
      "Organized category architectures designed for effortless product discovery",
      "Compatible with Shopify, WooCommerce, BigCommerce, and custom solutions"
    ],
    process: [
      { step: "01", title: "Catalog & Buyer Analysis", desc: "We analyze your product range, average order value, target demographics, and competitors." },
      { step: "02", title: "Store Wireframing", desc: "We layout home, category, product, and checkout templates focused on conversion optimization." },
      { step: "03", title: "UI Polish & Brand Theming", desc: "We design custom visuals, banners, typography, and cohesive shopping elements." },
      { step: "04", title: "Store Implementation & Testing", desc: "We integrate payment systems, test multi-currency options, and test checkout funnels." }
    ],
    faqs: [
      { q: "Which eCommerce platform do you recommend?", a: "We primarily recommend Shopify for simplicity and scaling, or WooCommerce (WordPress) for full customization control and zero recurring transaction commissions." }
    ]
  },

  // ─── 12. LANDING PAGE DESIGN ───────────────────────────────────
  {
    slug: "landing-page-design",
    category: "web-design",
    title: "High-Converting Landing Page Design",
    heroBadge: "PPC & Paid Social Conversion Optimization",
    metaTitle: "Landing Page Design Services | High-Converting PPC Pages",
    metaDescription: "Maximize your Google Ads and Meta Ads ROAS with custom high-converting landing page design services by Ahmad Local SEO Expert.",
    shortDesc: "Persuasive, ultra-fast landing pages engineered specifically for Google Ads and paid social campaigns.",
    headline: "Turn Ad Clicks Into Paying Clients with High-Converting Landing Pages",
    subheadline: "Stop sending paid ad traffic to generic homepages. We build dedicated, lightning-fast landing pages engineered with psychological conversion triggers.",
    mappedServices: [
      "Landing Page Design",
      "Web Design"
    ],
    technicalComponents: [
      "Single-Goal Conversion Funnel Layouts",
      "Lead Capture Form Optimization & Multi-Step Logic",
      "Above-the-Fold Value Proposition Structuring",
      "A/B Testing Readiness & Heatmap Tracking Hooks"
    ],
    benefits: [
      "Substantially higher conversion rates compared to standard website pages",
      "Improved Google Ads Quality Scores, lowering your average cost per click (CPC)",
      "Distraction-free layouts that remove top menus to keep focus on lead generation",
      "Compelling social proof integration: video testimonials, star ratings, and case studies",
      "Ultra-fast loading times (under 1.5 seconds) ensuring zero lost ad clicks",
      "Seamless integration with CRM platforms, email marketing, and WhatsApp"
    ],
    process: [
      { step: "01", title: "Offer & Audience Deconstruction", desc: "We pinpoint your primary value proposition, hook, and audience pain points." },
      { step: "02", title: "Copywriting & Wireframing", desc: "We structure persuasive copy, benefit headlines, objection handling, and CTAs." },
      { step: "03", title: "Design & High-Speed Build", desc: "We design and build the page with clean code and instant mobile rendering." },
      { step: "04", title: "Conversion Tracking & Testing", desc: "We configure Google Tag Manager events, Meta pixel conversions, and A/B variants." }
    ],
    faqs: [
      { q: "Why shouldn't I just send ad traffic to my homepage?", a: "Homepages have too many distractions, menus, and conflicting links. Landing pages focus on one specific goal (booking a call, filling a form), routinely doubling or tripling conversion rates." }
    ]
  },

  // ─── 13. RESPONSIVE WEB DESIGN ─────────────────────────────────
  {
    slug: "responsive-web-design",
    category: "web-design",
    title: "Responsive Web Design Services",
    heroBadge: "Mobile-First Adaptive Design",
    metaTitle: "Responsive Web Design Services | Mobile-First Optimization",
    metaDescription: "Deliver flawless user experiences across mobile, tablet, and desktop screens with responsive web design services by Ahmad Local SEO Expert.",
    shortDesc: "Fluid, mobile-first web designs that deliver frictionless experiences across desktop, tablet, and mobile.",
    headline: "Flawless Multi-Device Experiences Built for the Mobile-First Era",
    subheadline: "Over 65% of all web traffic originates from mobile devices. We ensure your website looks stunning, navigates intuitively, and loads instantly on every screen.",
    mappedServices: [
      "Responsive Web Design",
      "Web Design"
    ],
    technicalComponents: [
      "Fluid Grid Systems & Adaptive Typography",
      "Touch-Optimized Interactive Elements (48px+ targets)",
      "Dynamic Viewport Sizing & Media Query Architecture",
      "Responsive Picture Elements & WebP/AVIF Asset Delivery"
    ],
    benefits: [
      "Uniform brand consistency across iPhones, Androids, iPads, and 4K desktops",
      "Full alignment with Google's Mobile-First Indexing algorithmic requirements",
      "Effortless thumb navigation with sticky bottom bars and touch-friendly buttons",
      "Drastic reduction in mobile bounce rates and abandoned cart visits",
      "Elimination of awkward horizontal scrolling and tiny unreadable text",
      "Optimized data payload ensuring fast loads even on 3G and 4G connections"
    ],
    process: [
      { step: "01", title: "Breakpoint Strategy", desc: "We define precise responsive breakpoints matching the latest device screen resolutions." },
      { step: "02", title: "Mobile-First Wireframing", desc: "We design the smartphone experience first, then progressively enhance for larger screens." },
      { step: "03", title: "Cross-Device Testing", desc: "We test layouts across physical iOS, Android, macOS, and Windows hardware." },
      { step: "04", title: "Performance Optimization", desc: "We optimize font rendering, responsive image srcset attributes, and touch listeners." }
    ],
    faqs: [
      { q: "What is mobile-first design?", a: "Mobile-first design means prototyping the mobile interface before creating desktop layouts, ensuring the smartphone user experience is never an afterthought." }
    ]
  },

  // ─── 14. WEB DEVELOPMENT ───────────────────────────────────────
  {
    slug: "web-development",
    category: "web-development",
    title: "Custom Web Development",
    heroBadge: "Full-Stack Engineering & Scalable Systems",
    metaTitle: "Custom Web Development Services | Next.js, React & Node.js",
    metaDescription: "High-performance custom web development services by Ahmad Local SEO Expert. Scalable, secure Next.js, React, and full-stack solutions.",
    shortDesc: "Bespoke web applications built with Next.js, React, Node.js, and modern high-performance stacks.",
    headline: "High-Performance Full-Stack Web Development Built to Scale",
    subheadline: "When off-the-shelf templates cannot meet your business requirements, we engineer custom web applications using Next.js, React, and robust backend architectures.",
    mappedServices: [
      "Web Development",
      "Custom Web Development"
    ],
    technicalComponents: [
      "Server-Side Rendering (SSR) & Static Site Generation (SSG)",
      "RESTful API & GraphQL Integration",
      "Relational & NoSQL Database Architecture (MongoDB, PostgreSQL)",
      "Enterprise Security & OWASP Compliance"
    ],
    benefits: [
      "Blazing fast performance with sub-second page transition speeds",
      "Complete architectural freedom with zero platform limitations or subscription locks",
      "Enterprise-grade security preventing malware, brute force attacks, and vulnerabilities",
      "Seamless integration with third-party APIs, CRM platforms, and custom databases",
      "Scalable infrastructure capable of handling millions of monthly requests",
      "Clean, modular code built according to modern industry best practices"
    ],
    process: [
      { step: "01", title: "Technical Architecture Planning", desc: "We specify tech stack, database schemas, API contracts, and deployment pipelines." },
      { step: "02", title: "Frontend & Backend Development", desc: "We write clean, modular components using Next.js, React, Tailwind, and Node.js." },
      { step: "03", title: "API Integration & Testing", desc: "We connect databases, payment gateways, authentication, and conduct unit testing." },
      { step: "04", title: "Deployment & CI/CD", desc: "We deploy to Vercel or cloud infrastructure with automated continuous deployment." }
    ],
    faqs: [
      { q: "Why choose Next.js for web development?", a: "Next.js offers the ideal blend of React interactivity, server-side rendering for SEO, automatic image optimization, and lightning-fast edge performance." }
    ]
  },

  // ─── 15. WORDPRESS DEVELOPMENT ─────────────────────────────────
  {
    slug: "wordpress-development",
    category: "web-development",
    title: "WordPress Development Services",
    heroBadge: "Custom Themes, Plugins & Database Tuning",
    metaTitle: "WordPress Development Services | Ahmad Local SEO",
    metaDescription: "Professional WordPress development services by Ahmad Local SEO Expert. Custom theme development, plugin integration, and database speed tuning.",
    shortDesc: "Clean, fast PHP & headless WordPress themes, custom plugin integrations, and database tuning.",
    headline: "Engineered WordPress Development: Fast, Secure & Custom Coded",
    subheadline: "Move beyond bloated pre-made themes. We write custom WordPress PHP code, develop lightweight custom post types, and optimize database queries for rapid performance.",
    mappedServices: [
      "WordPress Development",
      "Web Development"
    ],
    technicalComponents: [
      "Custom Post Types & Advanced Custom Fields (ACF)",
      "MySQL Database Query & Transient Optimization",
      "Headless WordPress & REST API Endpoints",
      "Server-Level Caching (Redis / Memcached / LiteSpeed)"
    ],
    benefits: [
      "Lightweight codebase free of unnecessary bloated builder scripts",
      "Custom admin interfaces tailored precisely to your team's workflow",
      "Database cleanup removing orphaned metadata, revisions, and overhead",
      "Advanced security hardening against brute force attacks and XML-RPC exploits",
      "Automated staging environment setup for risk-free code testing",
      "Seamless integration with third-party software, CRMs, and email tools"
    ],
    process: [
      { step: "01", title: "Environment Setup & Git Workflow", desc: "We establish version-controlled staging environments and local development branches." },
      { step: "02", title: "Custom Theme & Block Development", desc: "We code custom Gutenberg blocks or lightweight ACF templates matching exact specs." },
      { step: "03", title: "Plugin Audit & Hardening", desc: "We eliminate redundant plugins, secure wp-admin, and set up Redis object caching." },
      { step: "04", title: "Production Migration", desc: "We migrate data cleanly, test live transactions, and enable automated daily backups." }
    ],
    faqs: [
      { q: "Can you fix a slow WordPress website?", a: "Yes! We specialize in WordPress speed optimization, routinely boosting Google PageSpeed scores from under 40 to 90+ on mobile and desktop." }
    ]
  },

  // ─── 16. E-COMMERCE DEVELOPMENT ────────────────────────────────
  {
    slug: "ecommerce-development",
    category: "web-development",
    title: "E-commerce Development Services",
    heroBadge: "WooCommerce & Shopify Custom Engineering",
    metaTitle: "E-commerce Development Services | WooCommerce & Shopify",
    metaDescription: "Scalable e-commerce development services by Ahmad Local SEO Expert. Custom WooCommerce, Shopify, and payment gateway integration.",
    shortDesc: "Scalable WooCommerce and custom eCommerce architectures with secure payment gateways and inventory sync.",
    headline: "Scalable E-Commerce Development Built for High-Volume Transactions",
    subheadline: "From custom WooCommerce architectures to headless Shopify storefronts, we develop robust online stores that process transactions securely and effortlessly.",
    mappedServices: [
      "E-commerce Development",
      "Web Development"
    ],
    technicalComponents: [
      "Payment Gateway Integration (Stripe, PayPal, Local Bank APIs)",
      "Inventory Management & ERP Webhook Sync",
      "Dynamic Tax, Shipping & Multi-Currency Rules",
      "PCI-DSS Security Compliance & SSL Encryption"
    ],
    benefits: [
      "Secure payment processing accepting major credit cards, Apple Pay, and local gateways",
      "Optimized database queries that keep product searches instant even with 10,000+ SKUs",
      "Automated order confirmation, shipping tracking, and customer account portals",
      "Custom discount rules, bundle builders, and dynamic upsell funnels",
      "Multi-currency and multi-language support for international eCommerce expansion",
      "Full inventory synchronization with physical retail POS and warehouse systems"
    ],
    process: [
      { step: "01", title: "Store Architecture Planning", desc: "We specify shipping matrices, payment methods, tax regulations, and product variants." },
      { step: "02", title: "Custom Store Build", desc: "We develop custom product loops, single product templates, cart drawers, and checkouts." },
      { step: "03", title: "Gateway & Webhook Testing", desc: "We test transactions in sandbox and live environments to ensure 100% order accuracy." },
      { step: "04", title: "Go-Live & Store Handoff", desc: "We configure abandoned cart automations, train your fulfillment team, and launch." }
    ],
    faqs: [
      { q: "Can you connect local Pakistani payment gateways like JazzCash or Easypaisa?", a: "Yes! For Pakistani clients, we integrate JazzCash, Easypaisa, Safepay, and direct bank APIs alongside international options like Stripe and PayPal." }
    ]
  },

  // ─── 17. WEBSITE MAINTENANCE ───────────────────────────────────
  {
    slug: "website-maintenance",
    category: "web-development",
    title: "Website Maintenance & Support",
    heroBadge: "24/7 Security, Backups & Speed Optimization",
    metaTitle: "Website Maintenance & Support Plans | Ahmad Local SEO",
    metaDescription: "Keep your website secure, ultra-fast, and updated with ongoing website maintenance plans by Ahmad Local SEO Expert.",
    shortDesc: "24/7 security monitoring, daily backups, speed audits, plugin updates, and emergency troubleshooting.",
    headline: "Proactive Website Maintenance, Security Hardening & 24/7 Support",
    subheadline: "Never worry about website crashes, broken plugins, malware attacks, or expired SSL certificates again. We monitor and protect your digital assets 24/7.",
    mappedServices: [
      "Website Maintenance",
      "Web Development"
    ],
    technicalComponents: [
      "Automated Daily Cloud Backups (Off-site Amazon S3)",
      "Real-Time Uptime Monitoring (60-second intervals)",
      "Malware Scanning & Web Application Firewall (WAF)",
      "Safe Core, Theme & Plugin Staging Updates"
    ],
    benefits: [
      "Peace of mind knowing dedicated web engineers monitor your website around the clock",
      "Zero downtime during software and plugin updates with pre-testing on staging servers",
      "Emergency recovery protocols that restore your website in minutes if disasters occur",
      "Ongoing monthly speed and Core Web Vitals maintenance to maintain search rankings",
      "Monthly technical health reports detailing updates, security scans, and improvements",
      "Dedicated developer hours included for content edits, banner changes, and fixes"
    ],
    process: [
      { step: "01", title: "Initial Onboarding & Audit", desc: "We audit existing security vulnerabilities, configure off-site backups, and benchmark speed." },
      { step: "02", title: "24/7 Monitoring Activation", desc: "We install real-time uptime sensors, firewall protection, and intrusion detection." },
      { step: "03", title: "Scheduled Staging Updates", desc: "We update CMS cores, plugins, and dependencies weekly inside isolated staging environments." },
      { step: "04", title: "Monthly Health Reporting", desc: "You receive an itemized monthly report covering security, uptime, speed, and completed tasks." }
    ],
    faqs: [
      { q: "What happens if my website goes down?", a: "Our monitoring sensors alert us within 60 seconds. Our engineering team immediately diagnoses the server or code issue and restores service promptly." }
    ]
  },

  // ─── 18. DIGITAL MARKETING STRATEGY ────────────────────────────
  {
    slug: "digital-marketing",
    category: "digital-marketing",
    title: "Digital Marketing Strategy",
    heroBadge: "Omnichannel Growth & Customer Acquisition",
    metaTitle: "Digital Marketing Strategy & Consulting | Ahmad Local SEO",
    metaDescription: "Scale your revenue with comprehensive digital marketing strategy and multi-channel campaigns by Ahmad Local SEO Expert.",
    shortDesc: "Omnichannel digital marketing strategies designed to acquire customers and compound revenue.",
    headline: "Comprehensive Digital Marketing Strategies Designed to Scale Revenue",
    subheadline: "Tired of fragmented marketing tactics that burn budget without results? We unify SEO, paid advertising, content, and conversion optimization into one cohesive growth engine.",
    mappedServices: [
      "Digital Marketing",
      "Digital Advertising",
      "Marketing Strategy",
      "Marketing Consulting"
    ],
    technicalComponents: [
      "Full-Funnel Customer Journey Mapping",
      "Omnichannel Attribution Modeling",
      "Competitor Media Spend Benchmarking",
      "Customer Lifetime Value (LTV) Optimization"
    ],
    benefits: [
      "A clear, unified marketing blueprint aligned with your company's revenue targets",
      "Diversified lead acquisition channels so your business never relies on just one source",
      "Elimination of wasteful ad spend through strict negative targeting and CRO",
      "Clear attribution showing exactly which campaigns generate closed deals",
      "Executive reporting with KPIs that matter: CPA, ROAS, pipeline value, and revenue",
      "International market penetration strategies tailored for USA, UK, Canada, Australia, and Pakistan"
    ],
    process: [
      { step: "01", title: "Business & Market Discovery", desc: "We analyze unit economics, target audience personas, margins, and historical campaign data." },
      { step: "02", title: "Funnel & Strategy Blueprint", desc: "We construct your tailored multi-channel strategy covering organic and paid acquisition." },
      { step: "03", title: "Campaign Execution", desc: "We deploy cross-channel campaigns, landing pages, tracking pixels, and conversion funnels." },
      { step: "04", title: "Attribution & Scaling", desc: "We double down on highest-performing channels while optimizing underperforming touchpoints." }
    ],
    faqs: [
      { q: "How do you measure digital marketing success?", a: "We focus on commercial metrics: cost per acquisition (CPA), return on ad spend (ROAS), total qualified leads, and net revenue growth." }
    ]
  },

  // ─── 19. GOOGLE ADS MANAGEMENT ─────────────────────────────────
  {
    slug: "google-ads",
    category: "digital-marketing",
    title: "Google Ads Management (PPC)",
    heroBadge: "High-ROAS Search, PMax & Remarketing",
    metaTitle: "Google Ads Management Services | High-ROAS PPC",
    metaDescription: "Drive high-intent commercial leads and sales with expert Google Ads management by Ahmad Local SEO Expert. Search, Performance Max, and Remarketing.",
    shortDesc: "Laser-focused Search, Performance Max, and Remarketing campaigns delivering low CPA and high ROAS.",
    headline: "Capture Ready-to-Buy Search Intent with High-ROAS Google Ads",
    subheadline: "Stop wasting budget on clicks that never convert. We build hyper-targeted Google Search, Performance Max, and Remarketing campaigns engineered for maximum return on ad spend.",
    mappedServices: [
      "Google Ads Management",
      "Digital Advertising",
      "Campaign Management"
    ],
    technicalComponents: [
      "Single-Keyword Ad Groups (SKAG) & Intent Clusters",
      "Negative Keyword Sculpting (preventing budget leakage)",
      "Enhanced Conversions & Server-Side Tracking",
      "Responsive Search Ad (RSA) Copy Testing"
    ],
    benefits: [
      "Immediate top-of-page visibility for your most valuable commercial keywords",
      "Drastic reduction in wasted ad spend through rigorous negative keyword management",
      "High Quality Scores that lower your cost per click below competitor averages",
      "Custom ad copy that pre-qualifies clicks and repels tire-kickers",
      "Advanced remarketing campaigns that recapture interested past visitors",
      "Transparent live dashboard access showing exact spend, clicks, leads, and ROAS"
    ],
    process: [
      { step: "01", title: "PPC Account & Intent Audit", desc: "We review existing account structure, negative keywords, search term reports, and wasted spend." },
      { step: "02", title: "Restructuring & Ad Creation", desc: "We group keywords into tightly-themed ad groups and write high-converting copy." },
      { step: "03", title: "Conversion Tracking Setup", desc: "We implement Google Tag Manager, call tracking, and enhanced conversion signals." },
      { step: "04", title: "Bid Optimization & Scaling", desc: "We utilize automated smart bidding (tCPA, tROAS) with weekly manual search term pruning." }
    ],
    faqs: [
      { q: "How much ad budget do I need to get started with Google Ads?", a: "We typically recommend a minimum starting ad spend of $500 to $1,500/month for local campaigns, and $2,000+/month for national or eCommerce campaigns to ensure adequate statistical volume." }
    ]
  },

  // ─── 20. META ADS MANAGEMENT ───────────────────────────────────
  {
    slug: "meta-ads",
    category: "digital-marketing",
    title: "Meta Ads Management (Facebook & Instagram)",
    heroBadge: "Creative-Led Social Advertising & Funnels",
    metaTitle: "Meta Ads Management Services | Facebook & Instagram Ads",
    metaDescription: "Generate qualified leads and eCommerce revenue with expert Meta ads management services by Ahmad Local SEO Expert. Facebook & Instagram campaigns.",
    shortDesc: "High-converting Facebook & Instagram ad funnels leveraging custom audiences and creative testing.",
    headline: "Scale Paid Social with Creative-Led Meta Ad Funnels That Convert",
    subheadline: "Harness the power of Facebook and Instagram's machine learning algorithms with high-converting video and image ad creatives, lookalike audiences, and retargeting funnels.",
    mappedServices: [
      "Meta Ads Management",
      "Digital Advertising",
      "Campaign Management"
    ],
    technicalComponents: [
      "Conversions API (CAPI) Server-Side Tracking",
      "Dynamic Creative Testing (DCT) Workflows",
      "Broad Audience Targeting & Lookalike Modeling",
      "Full-Funnel Retargeting (MOFU & BOFU)"
    ],
    benefits: [
      "Engage your ideal customers where they spend hours every single day",
      "Server-side Conversions API setup that bypasses iOS tracking restrictions",
      "Compelling visual creatives and direct-response copywriting that stops the scroll",
      "Dynamic retargeting showing exact products or services viewed by hesitant prospects",
      "Lead generation forms optimized for frictionless one-tap mobile submissions",
      "Weekly creative refreshes to eliminate ad fatigue and maintain low CPAs"
    ],
    process: [
      { step: "01", title: "Audience & Competitor Research", desc: "We spy on competitor ad libraries and identify high-converting customer avatars." },
      { step: "02", title: "Creative & Copy Production", desc: "We craft hook-heavy ad visuals, videos, and persuasive direct-response ad copy." },
      { step: "03", title: "Conversions API Setup", desc: "We configure server-side tracking to ensure 100% accurate attribution and data feed." },
      { step: "04", title: "Scientific Testing & Scaling", desc: "We test multiple creatives against broad audiences, scaling budget on winning combinations." }
    ],
    faqs: [
      { q: "Why are my current Facebook Ads getting more expensive?", a: "Rising ad costs are typically caused by ad creative fatigue, poor pixel data post-iOS14, or generic ad copy. We solve this through fresh creative testing and server-side Conversions API setup." }
    ]
  },

  // ─── 21. SOCIAL MEDIA MARKETING ────────────────────────────────
  {
    slug: "social-media-marketing",
    category: "digital-marketing",
    title: "Social Media Marketing Services",
    heroBadge: "Brand Engagement & Organic Community Building",
    metaTitle: "Social Media Marketing Services | Ahmad Local SEO",
    metaDescription: "Build brand authority, community engagement, and organic social growth across Facebook, Instagram, and LinkedIn with Ahmad Local SEO Expert.",
    shortDesc: "Strategic brand building, content distribution, and audience engagement across top social channels.",
    headline: "Build an Engaged, Loyal Community Across Major Social Platforms",
    subheadline: "Consistent, authoritative social media presence builds trust and primes prospects to choose your brand over competitors. We manage your social content from ideation to posting.",
    mappedServices: [
      "Social Media Marketing",
      "Digital Marketing"
    ],
    technicalComponents: [
      "Monthly Content Calendar & Asset Scheduling",
      "Platform-Specific Aspect Ratio Formatting (Reels, Carousels, Stories)",
      "Hashtag & Keyword SEO for Social Search",
      "Community Engagement & DM Lead Qualification"
    ],
    benefits: [
      "Consistent, professional posting schedule across Facebook, Instagram, and LinkedIn",
      "Custom branded graphics, short-form video reels, and educational carousel posts",
      "Increased brand affinity, credibility, and referral word-of-mouth",
      "Strategic hashtag and social SEO optimization to capture in-app searches",
      "Active comment moderation and direct message lead qualification",
      "Monthly engagement and audience growth analytics reports"
    ],
    process: [
      { step: "01", title: "Brand Voice & Visual Styleguide", desc: "We align on your tone, typography, color palettes, and messaging pillars." },
      { step: "02", title: "Monthly Content Planning", desc: "We prepare a complete 30-day content calendar of reels, carousels, and graphics for review." },
      { step: "03", title: "Design & Copywriting", desc: "Our creative team produces eye-catching visual assets and engaging captions." },
      { step: "04", title: "Publishing & Community Management", desc: "We publish at peak engagement hours and interact with followers to spark conversations." }
    ],
    faqs: [
      { q: "Which social media platforms should my business focus on?", a: "For local and B2C services, Instagram and Facebook deliver the strongest community engagement. For B2B services and consulting, LinkedIn and YouTube drive the highest-value executive leads." }
    ]
  },

  // ─── 22. LEAD GENERATION & CAMPAIGN MANAGEMENT ─────────────────
  {
    slug: "lead-generation",
    category: "digital-marketing",
    title: "Lead Generation & Campaign Management",
    heroBadge: "B2B & B2C Inbound Pipeline Engineering",
    metaTitle: "Lead Generation Services | Ahmad Local SEO Expert",
    metaDescription: "Accelerate your sales pipeline with predictable, automated inbound lead generation and campaign management by Ahmad Local SEO Expert.",
    shortDesc: "End-to-end B2B and B2C inbound lead generation pipelines with CRM tracking and conversion analytics.",
    headline: "Fill Your Sales Pipeline with Qualified, Ready-to-Buy Inbound Leads",
    subheadline: "Stop chasing cold prospects. We engineer inbound lead generation engines that attract high-intent buyers directly into your calendar, inbox, or CRM.",
    mappedServices: [
      "Lead Generation",
      "Campaign Management",
      "Marketing Consulting"
    ],
    technicalComponents: [
      "Multi-Step Lead Qualification Funnels",
      "CRM & Webhook Integrations (HubSpot, GoHighLevel, Zapier)",
      "Automated Instant SMS & Email Lead Notifications",
      "Conversion Rate Optimization (CRO) Feedback Loops"
    ],
    benefits: [
      "Predictable flow of pre-qualified leads delivered straight to your sales team",
      "Multi-step qualification forms that filter out tire-kickers and low-budget inquiries",
      "Instant automated notification alerts via WhatsApp, SMS, or email for rapid follow-up",
      "Integration with your favorite CRM platform for seamless lead lifecycle tracking",
      "End-to-end campaign ownership: landing pages, traffic, copywriting, and analytics",
      "Detailed cost-per-lead (CPL) and lead-to-opportunity conversion metrics"
    ],
    process: [
      { step: "01", title: "Ideal Customer Profile (ICP) Definition", desc: "We define exact criteria for what constitutes a high-value qualified lead for your business." },
      { step: "02", title: "Frictionless Funnel Engineering", desc: "We build dedicated landing pages, multi-step intake forms, and automated calendar booking." },
      { step: "03", title: "Traffic Orchestration", desc: "We funnel targeted traffic from Google Ads, Meta Ads, and Organic SEO into the pipeline." },
      { step: "04", title: "Optimization & CRM Automation", desc: "We automate instant follow-ups and refine form fields based on sales close rates." }
    ],
    faqs: [
      { q: "What makes your lead generation approach different?", a: "We don't sell recycled shared leads. We build custom inbound pipelines that belong 100% to your brand, generating exclusive, pre-qualified prospects ready to hire you." }
    ]
  }
];

// Helper functions for easy querying
export function getServiceBySlug(slug) {
  return allServices.find((s) => s.slug === slug);
}

export function getServicesByCategory(categoryId) {
  return allServices.filter((s) => s.category === categoryId);
}

export function getAllServiceSlugs() {
  return allServices.map((s) => s.slug);
}
