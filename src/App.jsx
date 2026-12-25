import { useEffect, useMemo, useState } from "react";
import LegalPage from "./LegalPage.jsx";
import { AnimatePresence, motion } from "motion/react";
import { useAutoAnimate } from "@formkit/auto-animate/react";
import {
  ArrowDown, ArrowUpLeft, ArrowUpRight, ArrowRight, Check,
  Code2, Github, Mail, Menu, Moon, Phone, Sparkles, Sun, X, Zap, Terminal
} from "lucide-react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const LINKS = {
  github: "https://github.com/mhamedshasho",
  email: "mailto:mhamedshasho2010@gmail.com",
  whatsapp: "https://wa.me/963995960632",
  phone: "tel:+963995960632"
};

const PROJECTS = [
  {
    number: "01",
    name: "Redro Store",
    type: "DIGITAL PRODUCT",
    title: "كتالوج رقمي للتطبيقات والمنتجات",
    titleEn: "A digital catalogue for apps and products",
    description: "منصة عربية وإنجليزية لاكتشاف تطبيقات Redro، مع تصنيفات وبحث وصفحات تفاصيل وتجربة قابلة للتثبيت كتطبيق ويب تقدمي.",
    descriptionEn: "An Arabic and English platform to discover Redro apps, with categories, search, product pages, and an installable progressive web app experience.",
    tags: ["React", "PWA", "JavaScript"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85",
    url: "https://redro-store-app.vercel.app/",
    repo: "https://github.com/mhamedshasho/Redro_store",
    tone: "store"
  },
  {
    number: "02",
    name: "Redro OS",
    type: "OPERATING SYSTEM",
    title: "رؤية Linux بهوية Redro",
    titleEn: "A Linux distribution with the Redro identity",
    description: "مشروع توزيعة مبنية على Arch Linux، بإصدار مكتبي يستهدف KDE Plasma وآخر خفيف للأجهزة محدودة الموارد باستخدام XFCE.",
    descriptionEn: "An Arch Linux-based distribution concept, with a desktop edition targeting KDE Plasma and a lighter XFCE edition for less powerful hardware.",
    tags: ["Arch Linux", "KDE", "XFCE"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85",
    url: "https://mhamedshasho.github.io/Redro-os-/",
    repo: "https://github.com/mhamedshasho/Redro-os-",
    tone: "os"
  },
];

const SKILLS = [
  { group: "WEB ENGINEERING", items: ["HTML5", "CSS3", "JavaScript", "React", "Responsive UI", "PWA"] },
  { group: "TOOLS & SYSTEMS", items: ["Git & GitHub", "Linux", "Arch Linux", "C++"] },
  { group: "DESIGN & PRODUCTION", items: ["UI / UX", "CorelDRAW", "EngView", "Packmage"] }
];

const NAV = [
  ["#work", "المشاريع", "Work"],
  ["#pricing", "الأسعار", "Pricing"],
  ["#about", "عنّي", "About"],
  ["#skills", "المهارات", "Skills"],
  ["#contact", "تواصل", "Contact"]
];

function SectionLabel({ index, children }) {
  return <div className="section-label"><span>{index}</span><i />{children}</div>;
}

function ProjectCard({ project, index, english }) {
  return (
    <motion.article
      className={"project-card project-" + project.tone}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.2, 0.75, 0.25, 1] }}
      whileHover={{ y: -7 }}
    >
      <a className="project-visual" href={project.url} target="_blank" rel="noreferrer" aria-label={(english ? "Open " : "افتح ") + project.name}>
        <img src={project.image} alt={(english ? "Project preview: " : "معاينة مشروع: ") + project.name} loading="lazy" decoding="async" onError={event => { event.currentTarget.hidden = true; event.currentTarget.parentElement.classList.add("image-fallback"); }} />
        <span className="project-visual-shade" />
        <span className="project-number">{project.number} / 02</span>
        <span className="project-open"><ArrowUpRight size={19} /></span>
        <span className="project-wordmark">{project.name}</span>
      </a>
      <div className="project-info">
        <div className="project-meta"><span>{project.type}</span><span className="project-live"><i /> {english ? "SELECTED WORK" : "مشروع مختار"}</span></div>
        <h3>{project.name}</h3>
        <h4>{english ? project.titleEn : project.title}</h4>
        <p>{english ? project.descriptionEn : project.description}</p>
        <div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">
          {english ? "Explore repository" : "استكشف المستودع"} <ArrowUpLeft size={16} />
        </a>
      </div>
    </motion.article>
  );
}

function App() {
  const [english, setEnglish] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [copied, setCopied] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [projectFilter, setProjectFilter] = useState("ALL");
  const [cookieNoticeOpen, setCookieNoticeOpen] = useState(true);
  const [listRef] = useAutoAnimate({ duration: 320, easing: "ease-in-out" });

  const heroSlides = [
    { eyebrow: "01 / DIGITAL PRODUCTS", title: ["DESIGN MEETS", "CODE."], copy: english ? "Interfaces with intention. Products built to solve real problems." : "واجهات لها هدف، ومنتجات رقمية تُبنى لحل مشكلات حقيقية.", image: PROJECTS[0].image, thumb: PROJECTS[0].image, label: "PRODUCT DESIGN" },
    { eyebrow: "02 / SYSTEMS THINKING", title: ["SYSTEMS WITH", "SOUL."], copy: english ? "Exploring Linux, open systems, and the foundations beneath the interface." : "استكشاف أنظمة Linux والبرمجيات المفتوحة وما يقف خلف الواجهة.", image: PROJECTS[1].image, thumb: PROJECTS[1].image, label: "LINUX & SYSTEMS" },
  ];



  const filteredProjects = useMemo(
    () => projectFilter === "ALL" ? PROJECTS : PROJECTS.filter(project => project.type === projectFilter),
    [projectFilter]
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#211b1d" : "#f7d9c6");
    const legalPath = ["/privacy-policy", "/terms-of-service", "/cookie-policy", "/refund-policy", "/accessibility"].includes(window.location.pathname.replace(/\/$/, ""));
    if (!legalPath) {
      document.documentElement.lang = english ? "en" : "ar";
      document.documentElement.dir = english ? "ltr" : "rtl";
      document.title = english ? "Mohamed Shasho — Developer & Redro Founder" : "محمد شاشو — مطوّر ومؤسس Redro";
    }
  }, [theme, english]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9
    });
    lenis.on("scroll", ScrollTrigger.update);
    const ticker = time => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((element, index) => {
        gsap.fromTo(element,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: Math.min(index % 4, 3) * 0.06,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true }
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);


  useEffect(() => {
    const closeOnEscape = event => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const scrollTo = id => {
    setMenuOpen(false);
    const target = document.querySelector(id);
    if (!target) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) target.scrollIntoView({ behavior: "auto" });
    else target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("mhamedshasho2010@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = LINKS.email;
    }
  };

  const t = english ? {
    availability: "OPEN TO SELECTED PROJECTS",
    role: "INDEPENDENT DEVELOPER · REDRO FOUNDER · SYRIA",
    heroLine1: "I build digital",
    heroLine2: "things with",
    heroAccent: "purpose.",
    intro: "I'm Mohamed Shasho — a developer and product builder focused on thoughtful interfaces, useful software, and distinctive digital experiences.",
    viewWork: "Explore my work",
    contact: "Let's talk",
    scroll: "SCROLL TO EXPLORE",
    selected: "SELECTED WORK",
    projectsTitle: "Ideas, engineered",
    projectsIntro: "A selection of products and experiments shaped by curiosity, iteration, and a focus on real utility.",
    aboutLabel: "A LITTLE ABOUT ME",
    aboutTitle: "Curiosity first.",
    aboutTitle2: "Craft in every detail.",
    aboutText: "I work across the layers of digital products — from structuring an idea and designing its interface to building, refining, and shipping the experience. Redro is where I bring that process together.",
    aboutText2: "My interests move between web engineering, Linux systems, interface design, and the small details that make software feel considered.",
    approach: "HOW I APPROACH WORK",
    approachTitle: "Clarity over noise.",
    approachText: "Good digital work should feel intuitive, load quickly, and make its purpose obvious. I value clear structure, responsive behavior, accessibility, and motion that supports the experience.",
    skills: "TOOLS I WORK WITH",
    skillsTitle: "A growing toolkit.",
    skillsIntro: "Technologies and disciplines I use to explore, design, and build.",
    contactEyebrow: "HAVE A PROJECT IN MIND?",
    contactTitle: "Let's make it",
    contactAccent: "real.",
    contactText: "Have an idea, a collaboration in mind, or a question about my work? Send me a message.",
    email: "Send an email",
    whatsapp: "Message on WhatsApp",
    footer: "Independent by nature. REDRO by design.",
    top: "BACK TO TOP"
  } : {
    availability: "متاح لمشاريع مختارة",
    role: "مطوّر مستقل · مؤسس Redro · سوريا",
    heroLine1: "أبني تجارب",
    heroLine2: "رقمية لها",
    heroAccent: "معنى.",
    intro: "أنا محمد شاشو، مطوّر ومهتم ببناء المنتجات الرقمية. أعمل على واجهات مدروسة وبرمجيات مفيدة وتجارب بصرية لها هوية واضحة.",
    viewWork: "استكشف أعمالي",
    contact: "لنتحدث",
    scroll: "مرّر لاكتشاف المزيد",
    selected: "أعمال مختارة",
    projectsTitle: "أفكار تتحوّل إلى منتجات",
    projectsIntro: "مجموعة من المشاريع والمنتجات التي بنيتها بدافع الفضول، والتجربة، والتركيز على الفائدة الحقيقية.",
    aboutLabel: "نبذة عنّي",
    aboutTitle: "الفضول أولاً.",
    aboutTitle2: "والتفاصيل تصنع الفرق.",
    aboutText: "أعمل على مختلف مراحل بناء المنتج الرقمي؛ من ترتيب الفكرة وتصميم الواجهة، إلى البرمجة والتحسين وإطلاق التجربة. في Redro أجمع هذه المراحل ضمن رؤية واحدة.",
    aboutText2: "تتنقل اهتماماتي بين هندسة الويب، وأنظمة Linux، وتصميم الواجهات، والتفاصيل الصغيرة التي تجعل استخدام البرمجيات أكثر وضوحاً.",
    approach: "كيف أعمل",
    approachTitle: "الوضوح قبل الضجيج.",
    approachText: "المنتج الجيد يجب أن يكون مفهوماً وسريعاً، وأن يوضح غايته من اللحظة الأولى. أهتم ببنية المحتوى، والاستجابة لكل الشاشات، وإمكانية الوصول، والحركة التي تخدم التجربة.",
    skills: "أدوات أعمل بها",
    skillsTitle: "مجموعة أدوات تتطور.",
    skillsIntro: "تقنيات ومجالات أستخدمها للاستكشاف والتصميم والبناء.",
    contactEyebrow: "هل لديك فكرة أو مشروع؟",
    contactTitle: "لنحوّلها إلى",
    contactAccent: "واقع.",
    contactText: "إذا كان لديك مشروع أو فكرة تعاون أو سؤال حول أعمالي، أرسل لي رسالة.",
    email: "راسلني بالبريد",
    whatsapp: "تواصل عبر واتساب",
    footer: "مستقل في العمل. Redro في الهوية.",
    top: "العودة للأعلى"
  };

  const legalRoutes = { "/privacy-policy": "privacy", "/terms-of-service": "terms", "/cookie-policy": "cookies", "/refund-policy": "refunds", "/accessibility": "accessibility" };
  const legalType = legalRoutes[window.location.pathname.replace(/\/$/, "")];
  if (legalType) return <LegalPage type={legalType} />;

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">{english ? "Skip to content" : "تجاوز إلى المحتوى"}</a>
      <header className="site-header">
        <a className="brand" href="#home" onClick={event => { event.preventDefault(); scrollTo("#home"); }} aria-label="Redro home">
          <span className="brand-copy brand-wordmark"><b>REDRO</b></span>
        </a>
        <nav className="desktop-nav" aria-label={english ? "Main navigation" : "التنقل الرئيسي"}>
          {NAV.map(([id, ar, en]) => <a href={id} key={id} onClick={event => { event.preventDefault(); scrollTo(id); }}>{english ? en : ar}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button language-button" onClick={() => setEnglish(value => !value)} aria-label="Switch language">{english ? "عربي" : "EN"}</button>
          <button className="icon-button" onClick={() => setTheme(value => value === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="icon-button mobile-menu-button" onClick={() => setMenuOpen(value => !value)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && <motion.div id="mobile-navigation" className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.22 }}>
          {NAV.map(([id, ar, en], index) => <motion.a key={id} href={id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.045 }} onClick={event => { event.preventDefault(); scrollTo(id); }}>{english ? en : ar}<ArrowUpLeft size={17} /></motion.a>)}
        </motion.div>}
      </AnimatePresence>

      <main id="main-content">
        <section className="hero-section" id="home">
          <div className="hero-backdrops" aria-hidden="true">
            {heroSlides.map((slide, index) => <div key={slide.eyebrow} className={"hero-backdrop " + (activeSlide === index ? "is-active" : "")} style={{ backgroundImage: "url('" + slide.image + "')" }} />)}
          </div>
          <div className="hero-mauve-wash" />
          <div className="hero-cloud hero-cloud-one" />
          <div className="hero-cloud hero-cloud-two" />
          <div className="hero-content page-wrap">
            <div className="hero-copy">
              <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <span className="availability-dot" />{t.availability}
              </motion.div>
              <p className="hero-kicker">{heroSlides[activeSlide].eyebrow} <span>·</span> {t.role}</p>
              <AnimatePresence mode="wait">
                <motion.div key={activeSlide} className="hero-slide-copy" initial={{ opacity: 0, x: 34, clipPath: "inset(0 0 0 100%)" }} animate={{ opacity: 1, x: 0, clipPath: "inset(0 0 0 0)" }} exit={{ opacity: 0, x: -24, clipPath: "inset(0 100% 0 0)" }} transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}>
                  <h1>{heroSlides[activeSlide].title.map(line => <span key={line}>{line}</span>)}</h1>
                  <p className="hero-intro">{heroSlides[activeSlide].copy}</p>
                </motion.div>
              </AnimatePresence>
              <div className="hero-actions">
                <button className="button button-primary" onClick={() => scrollTo("#work")}>{t.viewWork}<ArrowUpLeft size={17} /></button>
                <a className="hero-secondary-link" href="#contact" onClick={event => { event.preventDefault(); scrollTo("#contact"); }}>{t.contact}<ArrowUpRight size={16} /></a>
              </div>
              <div className="hero-socials">
                <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
                <a href={LINKS.email} aria-label="Email"><Mail size={17} /></a>
                <a href={LINKS.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone size={17} /></a>
                <span className="social-divider" />
                <span>{english ? "ALEPPO, SYRIA" : "حلب، سوريا"}</span>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-visual-glow" />
              <div className="hero-visual-frame">
                <img src={heroSlides[activeSlide].image} alt={(english ? "Featured visual: " : "صورة توضيحية: ") + heroSlides[activeSlide].label} />
                <div className="hero-visual-shade" />
                <span className="hero-visual-index">REDRO / 0{activeSlide + 1}</span>
                <span className="hero-visual-label">{heroSlides[activeSlide].label}</span>
              </div>
              <div className="hero-visual-orbit orbit-a" />
              <div className="hero-visual-orbit orbit-b" />
              <div className="hero-visual-stamp"><b>REDRO</b></div>
              <div className="hero-rail">
                {heroSlides.map((slide, index) => <button key={slide.eyebrow} className={"hero-thumb " + (activeSlide === index ? "active" : "")} onClick={() => setActiveSlide(index)} aria-label={"Show " + slide.label} aria-pressed={activeSlide === index}>
                  <img src={slide.thumb} alt="" />
                  <span>0{index + 1}</span>
                </button>)}
              </div>
            </div>
          </div>
          <div className="hero-bottom page-wrap">
            <span>{t.scroll}</span><ArrowDown size={16} /><span className="hero-bottom-line" />
            <span className="hero-counter">0{activeSlide + 1} <i>/ 02</i></span>
          </div>
          <div className="hero-discovery page-wrap">
            <button onClick={() => scrollTo("#work")}><span className="discovery-icon"><Code2 size={18} /></span><span><b>{english ? "Selected work" : "أعمال مختارة"}</b><small>{english ? "Explore 2 featured projects" : "استكشف مشروعين"}</small></span><ArrowUpRight size={17} /></button>
            <button onClick={() => scrollTo("#skills")}><span className="discovery-icon"><Terminal size={18} /></span><span><b>{english ? "Tools & systems" : "الأدوات والأنظمة"}</b><small>{english ? "My current toolkit" : "التقنيات التي أعمل بها"}</small></span><ArrowUpRight size={17} /></button>
            <button onClick={() => scrollTo("#contact")}><span className="discovery-icon"><Mail size={18} /></span><span><b>{english ? "Start a conversation" : "ابدأ محادثة"}</b><small>{english ? "Ideas, questions, collaboration" : "أفكار وأسئلة وتعاون"}</small></span><ArrowUpRight size={17} /></button>
          </div>
        </section>

        <section className="work-section section-space" id="work">
          <div className="page-wrap">
            <div className="section-heading" data-reveal>
              <div><SectionLabel index="01">{t.selected}</SectionLabel><h2>{t.projectsTitle}</h2></div>
              <p>{t.projectsIntro}</p>
            </div>
            <div className="project-toolbar" data-reveal>
              <span>{english ? "FILTER BY TYPE" : "تصفية حسب النوع"}</span>
              <div className="filter-buttons">
                {[["ALL", english ? "All work" : "كل الأعمال"], ["DIGITAL PRODUCT", "Digital"], ["OPERATING SYSTEM", "Systems"], ].map(([value, label]) =>
                  <button key={value} className={projectFilter === value ? "filter-active" : ""} aria-pressed={projectFilter === value} onClick={() => setProjectFilter(value)}>{label}</button>
                )}
              </div>
            </div>
            <div className="projects-grid" ref={listRef}>
              {filteredProjects.length ? filteredProjects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} english={english} />) : <p className="empty-state">{english ? "No projects match this filter yet." : "لا توجد مشاريع ضمن هذا التصنيف حالياً."}</p> }
            </div>
          </div>
        </section>

        <section className="pricing-section section-space" id="pricing">
          <div className="page-wrap">
            <div className="section-heading" data-reveal>
              <div>
                <SectionLabel index="02">{english ? "REDRO SERVICES" : "خدمات REDRO"}</SectionLabel>
                <h2>{english ? "Straightforward pricing." : "أسعار واضحة. حلول عملية."}</h2>
              </div>
              <p>{english ? "Focused digital products, built around the way you teach and manage your work." : "حلول رقمية مصممة لتناسب طريقة عملك، من التعليم وإدارة الطلاب إلى حضورك على الإنترنت."}</p>
            </div>
            <div className="pricing-grid">
              <article className="price-card" data-reveal>
                <span className="price-index">01 / EDUCATION</span>
                <div className="price-icon"><Code2 size={21} /></div>
                <h3>{english ? "Business app & website" : "تطبيق وموقع خاص بعملك"}</h3>
                <p>{english ? "A custom application and website tailored to your business and its workflow." : "تطبيق وموقع إلكتروني مصممان خصيصاً لعملك وطريقة إدارته."}</p>
                <div className="price-amount"><strong>$50</strong><span>{english ? "one-time project price" : "السعر المرجعي للمشروع"}</span></div>
                <a className="text-link price-cta" href={LINKS.whatsapp} target="_blank" rel="noreferrer">{english ? "Discuss this project" : "اطلب هذا المشروع"}<ArrowUpLeft size={17} /></a>
              </article>
              <article className="price-card price-card-featured" data-reveal>
                <span className="price-index">02 / INSTITUTE MANAGEMENT</span>
                <div className="price-icon"><Terminal size={21} /></div>
                <h3>{english ? "Institute management app" : "تطبيق إدارة المعهد"}</h3>
                <p>{english ? "A grades-management app for 9th-grade and baccalaureate students, with comprehensive institute administration." : "تطبيق للمعاهد لمتابعة علامات طلاب الصف التاسع والبكالوريا، مع نظام إدارة متكامل للطلاب والبيانات والنتائج."}</p>
                <div className="price-amount"><strong>$35</strong><span>{english ? "one-time project price" : "السعر المرجعي للمشروع"}</span></div>
                <a className="text-link price-cta" href={LINKS.whatsapp} target="_blank" rel="noreferrer">{english ? "Discuss this project" : "اطلب هذا المشروع"}<ArrowUpLeft size={17} /></a>
              </article>
            </div>
            <p className="pricing-payment"><ArrowUpRight size={16} />{english ? "Payment is accepted in Syrian pounds (SYP) only. The SYP amount is calculated using the exchange rate agreed at the time of payment." : "الدفع بالليرة السورية حصراً، ويُحدّد المبلغ بالليرة وفق سعر الصرف المتفق عليه وقت الدفع."}</p>
          </div>
        </section>

        <section className="about-section section-space" id="about">
          <div className="page-wrap about-grid">
            <div className="about-heading" data-reveal>
              <SectionLabel index="03">{t.aboutLabel}</SectionLabel>
              <h2>{t.aboutTitle}<br /><em>{t.aboutTitle2}</em></h2>
            </div>
            <div className="about-copy" data-reveal>
              <p className="about-lead">{t.aboutText}</p>
              <p>{t.aboutText2}</p>
              <div className="about-principle">
                <span><Sparkles size={16} /></span>
                <div><small>{t.approach}</small><h3>{t.approachTitle}</h3><p>{t.approachText}</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-space" id="skills">
          <div className="page-wrap">
            <div className="section-heading" data-reveal>
              <div><SectionLabel index="04">{t.skills}</SectionLabel><h2>{t.skillsTitle}</h2></div>
              <p>{t.skillsIntro}</p>
            </div>
            <div className="skills-grid">
              {SKILLS.map((group, index) => <motion.article className="skill-group" key={group.group} data-reveal whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
                <span className="skill-index">0{index + 1}</span>
                <h3>{group.group}</h3>
                <div className="skill-list">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </motion.article>)}
            </div>
            <div className="skills-footnote" data-reveal><Zap size={15} /><span>{english ? "Always learning. Always building." : "أتعلم باستمرار، وأحوّل المعرفة إلى تطبيق."}</span></div>
          </div>
        </section>

        <section className="contact-section section-space" id="contact">
          <div className="page-wrap">
            <div className="contact-panel" data-reveal>
              <div className="contact-orbit" />
              <div className="contact-content">
                <SectionLabel index="05">{t.contactEyebrow}</SectionLabel>
                <h2>{t.contactTitle}<br /><em>{t.contactAccent}</em></h2>
                <p>{t.contactText}</p>
                <div className="contact-actions">
                  <a className="button button-primary" href={LINKS.email}>{t.email}<Mail size={17} /></a>
                  <a className="contact-secondary-link" href={LINKS.whatsapp} target="_blank" rel="noreferrer">{t.whatsapp}<ArrowUpRight size={17} /></a>
                </div>
                <button className="copy-email" onClick={copyEmail} aria-label={english ? "Copy email address" : "نسخ عنوان البريد الإلكتروني"} aria-live="polite">{copied ? <Check size={15} /> : <Mail size={15} />}{copied ? (english ? "Copied" : "تم النسخ") : "mhamedshasho2010@gmail.com"}</button>
              </div>
              <div className="contact-side-note"><span>LET'S BUILD</span><b>REDRO<span>.</span></b><small>AVAILABLE FOR COLLABORATION</small></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-wrap footer-inner">
          <a className="brand footer-brand" href="#home" onClick={event => { event.preventDefault(); scrollTo("#home"); }}>
            <span className="brand-copy brand-wordmark"><b>REDRO</b></span>
          </a>
          <p>{t.footer}</p>
          <div className="footer-links"><a href="/privacy-policy">{english ? "PRIVACY" : "الخصوصية"}</a><a href="/terms-of-service">{english ? "TERMS" : "الشروط"}</a><a href="/cookie-policy">{english ? "COOKIES" : "ملفات الارتباط"}</a><a href="/refund-policy">{english ? "REFUNDS" : "الاسترداد"}</a><a href="/accessibility">{english ? "ACCESSIBILITY" : "إمكانية الوصول"}</a><a href={LINKS.github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={13} /></a><a href={LINKS.email}>EMAIL <ArrowUpRight size={13} /></a></div>
          <span className="footer-copy">© {new Date().getFullYear()} REDRO STUDIO</span>
        </div>
      </footer>

      {cookieNoticeOpen && <aside className="cookie-notice" role="status" aria-label={english ? "Cookie information" : "معلومات ملفات الارتباط"}>
        <div><strong>{english ? "Privacy by default" : "الخصوصية افتراضياً"}</strong><p>{english ? "This site does not use analytics or advertising cookies. External images and fonts may be requested from their providers." : "لا يستخدم الموقع ملفات تحليلات أو إعلانات. قد تُحمّل الصور والخطوط من مزوديها الخارجيين."} <a href="/cookie-policy">{english ? "Cookie policy" : "سياسة ملفات الارتباط"}</a></p></div>
        <button type="button" onClick={() => setCookieNoticeOpen(false)} aria-label={english ? "Dismiss cookie notice" : "إغلاق إشعار ملفات الارتباط"}>{english ? "Got it" : "حسناً"}</button>
      </aside>}

      <button className="back-top" onClick={() => scrollTo("#home")} aria-label={t.top}><ArrowRight size={17} /></button>
    </div>
  );
}

export default App;