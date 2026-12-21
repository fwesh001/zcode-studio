export const site = {
  name: "ZCODE Studio",
  tagline: "Crafting clean design & beautiful UI",
  altTagline: "We build brands, websites & products",
  url: "https://studio.zabdiel.tech",
  email: "hello@zabdiel.cv",
  // Public WhatsApp from zabdiel.tech portfolio; NEXT_PUBLIC_WHATSAPP_NUMBER overrides.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2347025067494",
  marker: "zcode-studio-v1",
};
export const whatsappLink = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi ZCODE Studio, I need a website/product. My idea is: ")}`
  : "";

export type Project = {
  slug: string; name: string; outcome: string; role: string; year: string;
  stack: string[]; live: string; color: string; images: string[];
  problem: string; built: string[]; highlights: string[]; result: string;
};
export const projects: Project[] = [
  {
    slug: "njpst", name: "NJPST",
    outcome: "Digital portal for the Polymer Institute of Nigeria's peer-reviewed journal.",
    role: "Frontend + Portal build", year: "2026",
    stack: ["Next.js", "OJS", "Editorial workflows"],
    live: "https://njpst.org", color: "#0B6B4F",
    images: ["/work/njpst-home-hq.webp", "/work/njpst-articles-hq.webp", "/work/njpst-editorial-hq.webp", "/work/njpst-mobile-hq.webp"],
    problem: "Decades of Nigerian polymer research sat in print. The journal needed a modern, open-access digital home researchers could actually browse.",
    built: ["Article browsing with PDF viewing", "Editorial workflows and volume management", "Visitor-experience redesign with responsive navigation"],
    highlights: ["Open-access academic publishing, digitised end to end", "System health and staging tooling for safe updates"],
    result: "Live journal portal serving the Polymer Institute of Nigeria.",
  },
  {
    slug: "resultapp", name: "ResultApp",
    outcome: "Multi-tenant school results and report-card platform for Nigerian schools.",
    role: "Design + Frontend + Product build", year: "2026",
    stack: ["Next.js", "Supabase", "Multi-tenant SaaS"],
    live: "https://resultapp.org", color: "#3B82F6",
    images: ["/work/resultapp-home-hq.webp", "/work/resultapp-demo-hq.webp", "/work/resultapp-features-hq.webp", "/work/resultapp-mobile-hq.webp"],
    problem: "Schools compile results by hand or in spreadsheets — slow, error-prone, and report cards take days to produce.",
    built: ["Automated result compilation, grading and report-card generation", "Each school gets a dedicated subdomain portal", "Slots-and-credits pricing — no subscriptions, no expiry", "Admin, staff and student dashboards"],
    highlights: ["Built for Nigerian school workflows and grading patterns", "Mobile navigation for school admins and staff portal"],
    result: "Live platform in active development with schools onboarding.",
  },
  {
    slug: "dwellng", name: "dwellNG",
    outcome: "Student-first property marketplace for Nasarawa State with the full move-in cost upfront.",
    role: "Design + Frontend + Product build", year: "2026",
    stack: ["Next.js", "Supabase", "Tailwind", "Vercel"],
    live: "https://nasarawa-property-platform.vercel.app", color: "#0B6B4F",
    images: ["/work/dwellng-home.webp", "/work/dwellng-search.webp", "/work/dwellng-detail.webp"],
    problem: "Students and renters in Nasarawa were hunting for rooms through scattered agents, with agency, agreement and caution fees only revealed late. Nobody showed the real total cost of moving in.",
    built: ["Marketplace across all 13 Nasarawa LGAs — rent, shared, commercial, land, sales and short lets", "Total move-in package: rent + agency + agreement + caution + service charge, auto-calculated", "Chat, saved listings with compare, inspection requests, reports and blocking", "Admin, moderator and dev staff roles with audit trail", "Transactional email system with custom templates"],
    highlights: ["Mobile-first, designed at phone width first", "Nigerian fee breakdowns rolled into one hero number", "Row-level security in Postgres so a future mobile app reuses the same backend"],
    result: "Live client MVP, managed and iterated in production.",
  },
  {
    slug: "tally-pay", name: "Tally Pay",
    outcome: "Transport ticketing with checkout and single-use QR boarding tickets.",
    role: "Team build — frontend", year: "2026",
    stack: ["Next.js", "QR tickets", "Payments (test mode)"],
    live: "https://tally-pay-five.vercel.app", color: "#E8A33D",
    images: ["/work/tally-home.webp", "/work/tally-passenger.webp", "/work/tally-driver.webp"],
    problem: "Campus and city transport still runs on cash and paper. Passengers queue, drivers guess who paid, and nobody has a record.",
    built: ["Passenger flow: pick a route, pay, get a single-use QR ticket", "Driver flow: scan to board, ticket burns after one use", "Route and fare data for real campus directions"],
    highlights: ["Built and submitted at GDG OAU Builders Jam 2026", "Two-sided product: passenger app and driver scanner in one build"],
    result: "Submitted prototype with certificate of participation (Team Tally Pay), GDG OAU Builders Jam 2026.",
  },
  {
    slug: "voxy", name: "VOXY",
    outcome: "Autonomous AI workforce platform — your business deserves an AI employee.",
    role: "Product Manager, Team BlockX", year: "2026",
    stack: ["Product", "AI agents", "Fintech"],
    live: "https://voxyvoice.vercel.app", color: "#FF6B57",
    images: ["/work/voxy-home.webp", "/work/voxy-features.webp", "/work/voxy-how.webp"],
    problem: "Small businesses lose sales to slow replies and repetitive admin, but hiring a full team is out of reach.",
    built: ["AI employee concept for business operations and customer conversations", "Product direction, positioning and pitch for a 48-hour hackathon build"],
    highlights: ["1st Runner Up — JCI Nigeria Global Digital Economy Hackathon, Fintech (2nd of 10 finalists)", "Product management: scope, story and demo under hackathon pressure"],
    result: "1st Runner Up, JCI Nigeria Global Digital Economy Hackathon (Fintech), October 2026.",
  },
];

export const services = [
  { id: "websites", title: "Websites", price: "from ₦250,000", usd: "~$180", desc: "Business sites, landing pages, portfolios and event pages that load fast and convert.", items: ["1–10 pages, mobile-first", "WhatsApp + contact built in", "SEO + indexing setup", "Deploy + handover notes"] },
  { id: "products", title: "Products & MVPs", price: "from ₦1,500,000", usd: "~$1,075", desc: "Web apps, dashboards, portals and marketplaces with real engineering behind them.", items: ["Next.js + Supabase (auth, DB, storage)", "Admin basics included", "Scoped MVP, fixed quote", "Launch checklist + roadmap"] },
  { id: "branding", title: "Branding & Graphics", price: "from ₦200,000", usd: "~$145", desc: "Logo, identity and graphics that make a small business look like a serious one.", items: ["Logo suite (SVG/PNG)", "Colour + type system", "Social media templates", "Brand mini-guideline"] },
  { id: "ui", title: "UI Design", price: "scoped quote", usd: "on request", desc: "Product interface design and redesigns — what is designed is what ships.", items: ["App + web UI design", "Design systems", "Redesigns of existing products", "Figma files or design-in-code"] },
];

export const packages = [
  { name: "Launch", price: "₦250,000", usd: "~$180", range: "typical ₦250k–₦450k", forWho: "Landing page / small business site", items: ["1–5 pages", "Mobile-first design + build", "WhatsApp CTA + contact form", "Basic SEO", "Deploy + handover"] },
  { name: "Studio", price: "₦600,000", usd: "~$430", range: "typical ₦600k–₦1.2m", forWho: "Full business website + brand refresh", items: ["Up to ~10 pages", "Brand refresh included", "Analytics + email setup", "Google/Bing indexing", "Priority support window"], featured: true },
  { name: "Product", price: "₦1,500,000", usd: "~$1,075", range: "typical ₦1.5m–₦4m lean MVP", forWho: "MVP / web app (scoped quote)", items: ["Auth + dashboard + database", "Admin basics", "Milestone payments 50/25/25", "Launch support", "Iteration roadmap"] },
  { name: "Brand Kit", price: "₦200,000", usd: "~$145", range: "typical ₦200k–₦400k", forWho: "Logo + identity", items: ["Logo suite (SVG/PNG)", "Colours + type system", "Social templates", "Brand mini-guideline"] },
];

export const faqs = [
  { q: "How much will my project cost?", a: "Packages start at ₦250,000 for a landing/small business site, ₦600,000 for a full studio website, ₦1,500,000 for a product MVP and ₦200,000 for a brand kit. You get a fixed written quote before any work starts — no surprises mid-project." },
  { q: "How do payments work?", a: "50% to start, 50% at launch. Larger product builds can split 50/25/25 across milestones. Bank transfer in Nigeria, international options on request. Final files and code hand over after final payment." },
  { q: "How long does it take?", a: "Landing pages typically ship in days, business sites in 1–3 weeks, MVPs are scoped per project. You get a staging link from day one and check progress on your own phone." },
  { q: "Who owns the domain, code and design?", a: "You do. Your domain is registered in your name, and design files and code are handed over at launch. No hostage situations." },
  { q: "How many revisions are included?", a: "Two consolidated revision rounds per phase. Extra rounds are quoted first, never billed silently." },
  { q: "Do you maintain the site after launch?", a: "Yes — care plans from ₦50,000/month cover updates, monitoring and small improvements. Every launch also includes a bug-fix window." },
  { q: "Where are you based?", a: "Abuja, Nigeria — working with clients across Nigeria and remotely worldwide." },
];
