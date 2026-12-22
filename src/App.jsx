import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpLeft, ArrowUpRight, ArrowUp, GitBranch, Mail, Menu, X, Sun, Moon, ChevronLeft } from "lucide-react";

const storeUrl = "https://redro-store-app.vercel.app/";
const githubUrl = "https://github.com/mhamedshasho";
const emailUrl = "mailto:mhamedshasho2010@gmail.com";

const capabilities = [
  {
    number: "01",
    title: "تطوير البرمجيات",
    body: "تطبيقات ومواقع وأدوات رقمية تبدأ من مشكلة حقيقية وتنتهي بتجربة واضحة وسريعة.",
  },
  {
    number: "02",
    title: "هندسة المنتجات",
    body: "من الفكرة والهيكل إلى الواجهة والتجربة، مع اهتمام بالتفاصيل التي تجعل المنتج قابلًا للاستخدام فعلًا.",
  },
  {
    number: "03",
    title: "التصميم والإنتاج",
    body: "تجهيز ملفات الطباعة والتغليف والقص باستخدام أدوات متخصصة، مع عقلية رقمية تهتم بالدقة.",
  },
];

const stack = ["HTML", "CSS", "JavaScript", "React", "C++", "Git & GitHub", "Linux", "UI / UX", "CorelDRAW", "EngView", "Packmage"];

const projects = [
  { id: "store", number: "01", title: "Redro Store", category: "منصة تطبيقات وأدوات", description: "مساحة تجمع التطبيقات والأدوات التي تُبنى تحت هوية Redro.", detail: "واجهة متجر رقمية للوصول إلى منتجات Redro ومشاريعه.", overview: "منصة مركزية لاستكشاف التطبيقات والأدوات التي تصدر ضمن منظومة Redro، مع تجربة واضحة للوصول إلى المنتجات.", focus: ["تنظيم المنتجات الرقمية", "تجربة تصفح مباشرة", "هوية موحدة لمنظومة Redro"], status: "قيد التطوير المستمر", href: storeUrl, action: "زيارة المتجر", accent: "redro" },
  { id: "os", number: "02", title: "Redro OS", category: "نظام تشغيل", description: "مشروع توزيعة Linux سورية يركّز على سهولة الاستخدام وهوية Redro.", detail: "تطوير تجربة سطح مكتب مبنية على Arch Linux، مع اهتمام بالمستخدمين القادمين من Windows.", overview: "توزيعة Linux بهوية سورية وتجربة مألوفة للمستخدمين الجدد على Linux، مع اعتماد Arch Linux أساساً للإصدارين.", focus: ["Arch Linux كأساس", "KDE Plasma وتجربة مألوفة", "نسخة Core ونسخة Core Light"], status: "قيد البناء", href: "https://github.com/mhamedshasho/Redro-os-", action: "مستودع المشروع", accent: "os" },
  { id: "cash", number: "03", title: "Aleppo Center Cash", category: "إدارة ومحاسبة", description: "برنامج لإدارة العمل اليومي والفواتير ومساحات العمل المشتركة.", detail: "منتج عملي موجّه لتنظيم العمليات اليومية ومتابعة الفواتير.", overview: "برنامج يساعد الأعمال الصغيرة على تنظيم الفواتير والعمليات اليومية، مع دعم مساحات العمل المشتركة بين أعضاء الفريق.", focus: ["إنشاء وإدارة الفواتير", "مساحات عمل مشتركة", "تنظيم العمليات اليومية"], status: "منتج قيد التطوير", href: "#contact", action: "استفسر عن المشروع", accent: "cash" },
  { id: "connect", number: "04", title: "Redro Connect", category: "أدوات اتصال", description: "مشروع يهدف إلى ربط الهاتف بالحاسوب ضمن تجربة استخدام واضحة.", detail: "أداة مستقلة ضمن منظومة Redro.", overview: "فكرة أداة تربط الهاتف بالحاسوب لتسهيل التواصل بين الجهازين ضمن واجهة عملية وسهلة الاستخدام.", focus: ["ربط الهاتف بالحاسوب", "تجربة استخدام مباشرة", "تكامل ضمن منظومة Redro"], status: "مرحلة التخطيط والتطوير", href: "https://github.com/mhamedshasho", action: "المزيد من المشاريع", accent: "connect" },
];

const pricing = [
  { number: "01", title: "موقع شخصي", price: "$15", note: "هوية واضحة وحضور رقمي يعبّر عنك.", items: ["صفحة تعريفية متجاوبة", "تصميم مخصص وبسيط", "روابط التواصل الأساسية"] },
  { number: "02", title: "تطبيق معهد", price: "$30", note: "بداية عملية لمعهد يريد تنظيم حضوره الرقمي.", items: ["واجهة متجاوبة للمعهد", "صفحات الخدمات والمعلومات", "تجربة استخدام مرتبة وواضحة"] },
  { number: "03", title: "إصلاح مشكلة مجتمعية", price: "$0", note: "لأن الحلول المفيدة يجب أن تبقى قريبة من الناس.", items: ["تقييم المشكلة والفكرة", "حل أولي قابل للتجربة", "بدون رسوم على العمل المجتمعي"] },
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("redro-portfolio-theme") || "dark"; } catch { return "dark"; }
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState("store");
  const [activeSection, setActiveSection] = useState("top");
  const [showTopButton, setShowTopButton] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [detailProject, setDetailProject] = useState(null);
  const [skillFilter, setSkillFilter] = useState("all");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#111111" : "#f1eee8");
    try { localStorage.setItem("redro-portfolio-theme", theme); } catch {}
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const root = document.documentElement;
      const maxScroll = root.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
      root.style.setProperty("--scroll-progress", `${progress}%`);
      setShowTopButton(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", "about", "work", "process", "pricing", "capabilities", "stack", "contact"];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-18% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
      if (event.key === "Escape") {
        setDetailProject(null);
        setCommandOpen(false);
        setCommandQuery("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!commandOpen) { setCommandQuery(""); return; }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [commandOpen]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => { if (event.key === "Escape") setSidebarOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sidebarOpen]);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="site-shell" dir="rtl" data-theme={theme}>
      <a className="skip-link" href="#top">تجاوز إلى المحتوى</a>
      <div className="scroll-progress" aria-hidden="true" />
      <div className={`sidebar-scrim ${sidebarOpen ? "is-open" : ""}`} onClick={() => setSidebarOpen(false)} />
      <aside id="redro-sidebar" className={`glass-sidebar ${sidebarOpen ? "is-open" : ""}`} aria-label="القائمة الجانبية" aria-hidden={!sidebarOpen}>
        <div className="sidebar-head">
          <a className="brand" href="#top" onClick={() => setSidebarOpen(false)}><span className="brand-mark">R<span>.</span></span><span className="brand-name">REDRO</span></a>
          <button className="icon-button sidebar-close" aria-label="إغلاق القائمة" onClick={() => setSidebarOpen(false)}><X size={19} /></button>
        </div>
        <div className="sidebar-profile"><span className="profile-orb">R.</span><div><strong>محمد شاشو</strong><small>مؤسس Redro · سوريا</small></div></div>
        <span className="sidebar-caption">استكشف الموقع</span>
        <nav className="sidebar-nav">
          {[["top","الرئيسية"],["about","عنّي"],["work","المشاريع"],["process","طريقة العمل"],["pricing","الأسعار"],["capabilities","المهارات"],["stack","الأدوات"],["contact","تواصل"]].map(([href,label],i) => <a className={activeSection === href ? "is-active" : ""} aria-current={activeSection === href ? "location" : undefined} href={`#${href}`} key={href} onClick={() => setSidebarOpen(false)}><span className="sidebar-index">{String(i+1).padStart(2,"0")}</span>{label}<ChevronLeft size={15} /></a>)}
        </nav>
        <div className="sidebar-bottom"><span className="sidebar-status" /> متاح للأفكار والتعاون</div>
      </aside>
      <nav className="topbar" aria-label="التنقل الرئيسي">
        <a className="brand" href="#top" aria-label="Redro الصفحة الرئيسية">
          <span className="brand-mark">R<span>.</span></span>
          <span className="brand-name">REDRO</span>
        </a>
        <div className="topbar-tools">
          <button className="icon-button menu-trigger" onClick={() => setSidebarOpen(true)} aria-label="فتح القائمة" aria-expanded={sidebarOpen} aria-controls="redro-sidebar"><Menu size={20} /><span>القائمة</span></button>
          <button className="command-trigger" onClick={() => setCommandOpen(true)} aria-label="فتح البحث السريع"><span>بحث سريع</span><kbd>⌘ K</kbd></button>
          <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"} title={theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن"}>{theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}<span>{theme === "dark" ? "Light" : "Dark"}</span></button>
        </div>
      </nav>

      <section className="hero section-pad" id="top">
        <div className="hero-grid">
          <div className="hero-intro">
            <div className="eyebrow"><span className="eyebrow-dot" /> مطوّر مستقل ومؤسس Redro</div>
            <h1>أبني التقنية<br /><em>بفكرة وهوية.</em></h1>
            <p className="hero-copy">أنا محمد شاشو، مطوّر سوري مستقل وطالب تقنيات حاسوب. أحوّل الأفكار الواضحة إلى تطبيقات وأدوات رقمية تستحق الاستخدام.</p>
            <div className="hero-actions">
              <a className="button button-solid" href={storeUrl} target="_blank" rel="noreferrer">استكشف Redro Store <ArrowUpLeft size={18} /></a>
              <a className="text-link" href={githubUrl} target="_blank" rel="noreferrer">حساب GitHub <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="hero-side">
            <div className="hero-orbit" aria-hidden="true"><span>R.</span><div className="orbit-line orbit-one" /><div className="orbit-line orbit-two" /></div>
            <p className="side-note">أتعلم، أبني،<br />وأطوّر باستمرار.</p>
            <div className="location-note"><span>سوريا</span><span className="line" /><span>مطور مستقل</span></div>
          </div>
        </div>
        <div className="hero-footer"><span>01 / 05</span><span className="scroll-cue">مرّر لاكتشاف القصة <ArrowDownLeft size={16} /></span><span>REDRO / STUDIO</span></div>
      </section>

      <section className="about section-pad section-paper reveal" id="about">
        <div className="section-label"><span>01 — وراء Redro</span><span>قصة مستمرة</span></div>
        <div className="about-grid">
          <div><h2>من شغف<br />بالتقنية إلى<br /><span>منتجات يستخدمها الناس.</span></h2></div>
          <div className="about-copy"><p className="lead">Redro مساحة أعمل من خلالها على تحويل الأفكار إلى تطبيقات وأدوات رقمية عملية.</p><p>أتعامل مع كل مشروع كفرصة للتعلّم والتحسين، مع اهتمام خاص بالتفاصيل وسهولة الاستخدام والاستقلالية التقنية. لا أبحث عن التعقيد؛ أبحث عن فكرة واضحة ومنتج يعرف لماذا وُجد.</p><div className="signature"><span className="signature-line" /><span>MHAMED SHASHO<br /><small>FOUNDER OF REDRO</small></span></div></div>
        </div>
      </section>

      <section className="work section-pad reveal" id="work">
        <div className="section-label"><span>02 — النظام الذي أبنيه</span><span>منتجات وأدوات</span></div>
        <div className="work-heading"><h2>أفكار تتحول<br /><span>إلى تجارب حقيقية.</span></h2><p>أبني تحت اسم Redro أشياء صغيرة، مفيدة، ومصممة لتكبر مع الوقت.</p></div>
        <div className="project-showcase" aria-label="مشاريع Redro">
          {projects.map((project) => <article className={`project-card ${expandedProject === project.id ? "is-expanded" : ""} project-${project.accent}`} key={project.id}>
            <button className="project-card-trigger" onClick={() => setExpandedProject(expandedProject === project.id ? "" : project.id)} aria-expanded={expandedProject === project.id}>
              <span className="project-number">{project.number} / 04</span><span className="project-symbol">{project.accent === "os" ? "OS" : project.accent === "cash" ? "AC" : project.accent === "connect" ? "↗" : "R."}</span><span className="project-card-title">{project.title}</span><span className="project-category">{project.category}</span><span className="project-expand">{expandedProject === project.id ? <X size={17} /> : <ArrowUpLeft size={19} />}</span>
            </button>
            <div className="project-card-details"><p>{project.description}</p><p className="project-detail-copy">{project.detail}</p><button className="project-more" type="button" onClick={() => setDetailProject(project)}>التفاصيل <ArrowUpLeft size={15} /></button><a href={project.href} target={project.href.startsWith("http") ? "_blank" : undefined} rel={project.href.startsWith("http") ? "noreferrer" : undefined}>{project.action}<ArrowUpLeft size={16} /></a></div>
          </article>)}
        </div>
      </section>

      <section className="process section-pad reveal" id="process">
        <div className="section-label"><span>03 — كيف تتحول الفكرة</span><span>من الوضوح إلى التنفيذ</span></div>
        <div className="process-grid">
          <h2>لا أبيع<br /><span>التعقيد.</span></h2>
          <div className="process-copy"><p className="lead">أبدأ بالسؤال الصحيح، ثم أبني أقل نسخة مفيدة يمكن استخدامها فعلًا.</p><div className="process-steps"><div><b>01</b><span>نفهم المشكلة</span></div><div><b>02</b><span>نرسم التجربة</span></div><div><b>03</b><span>نبني ونحسّن</span></div></div></div>
        </div>
      </section>

      <section className="pricing section-pad section-paper reveal" id="pricing">
        <div className="section-label"><span>04 — أسعار واضحة</span><span>ابدأ بالحجم المناسب</span></div>
        <div className="pricing-heading"><h2>شيء مفيد<br /><span>بسعر مفهوم.</span></h2><p>هذه أسعار البداية للمشاريع الصغيرة والواضحة. كل مشروع يبدأ بمحادثة قصيرة لفهم المطلوب قبل التنفيذ.</p></div>
        <div className="pricing-grid">{pricing.map((item, index) => <article className={`price-card ${index === 1 ? "price-card-featured" : ""}`} key={item.number}><div className="price-top"><span>{item.number}</span><span>{item.title}</span></div><div className="price-value">{item.price}<small> USD</small></div><p>{item.note}</p><ul>{item.items.map((feature) => <li key={feature}><span>+</span>{feature}</li>)}</ul><a className="price-link" href={emailUrl}>ابدأ محادثة <ArrowUpLeft size={16} /></a></article>)}</div>
      </section>

      <section className="capabilities section-pad section-lime reveal" id="capabilities">
        <div className="section-label dark-label"><span>05 — كيف أعمل</span><span>وضوح قبل كل شيء</span></div>
        <div className="capability-list">{capabilities.map((item) => <article className="capability" key={item.number}><span className="cap-number">{item.number}</span><h3>{item.title}</h3><p>{item.body}</p><ArrowUpLeft className="cap-arrow" size={22} /></article>)}</div>
      </section>

      <section className="stack section-pad reveal" id="stack">
        <div className="section-label"><span>06 — الأدوات</span><span>ما أستخدمه وأستكشفه</span></div>
        <div className="stack-grid"><h2>الأدوات تتغير.<br /><span>حبّ البناء ثابت.</span></h2><div className="skills-explorer">
          <div className="skill-filters" role="group" aria-label="تصفية مجموعات الأدوات">
            {[["all","الكل"],["web","الويب"],["engineering","البرمجة"],["design","التصميم"],["systems","الأنظمة"]].map(([id,label]) => <button key={id} type="button" className={skillFilter===id?"is-active":""} onClick={()=>setSkillFilter(id)}>{label}</button>)}
          </div>
          <div className="skill-groups">
            {[
              {id:"web",title:"تطوير الويب",items:["HTML","CSS","JavaScript","React"]},
              {id:"engineering",title:"البرمجة والأدوات",items:["C++","Git & GitHub"]},
              {id:"systems",title:"الأنظمة",items:["Linux"]},
              {id:"design",title:"التصميم والإنتاج",items:["UI / UX","CorelDRAW","EngView","Packmage"]}
            ].filter(group=>skillFilter==="all"||skillFilter===group.id).map(group=><article className="skill-group" key={group.id}><div className="skill-group-heading"><span>{group.title}</span><small>{String(group.items.length).padStart(2,"0")} أدوات</small></div><div className="tags">{group.items.map(item=><span key={item} className="tag">{item}</span>)}</div></article>)}
          </div>
        </div></div>
      </section>

      <section className="contact section-pad section-paper reveal" id="contact">
        <div className="contact-inner"><div className="section-label"><span>07 — لنبدأ</span><span>متاح للأفكار الجادة</span></div><h2>لديك فكرة<br /><span>تستحق التنفيذ؟</span></h2><p>أرحب بالأفكار الجادة، الملاحظات، وفرص التعاون التقني.</p><div className="contact-actions"><a className="button button-dark" href={emailUrl}><Mail size={18} /> راسلني</a><a className="button button-outline" href={githubUrl} target="_blank" rel="noreferrer"><GitBranch size={18} /> GitHub</a></div></div><div className="contact-mark" aria-hidden="true">R<span>.</span></div>
      </section>

      <footer className="footer section-pad"><div className="footer-brand"><span className="brand-mark">R<span>.</span></span><span>استقلالية بالتوجه.<br />Redro بالتصميم.</span></div><div className="footer-links"><a href={emailUrl}>البريد الإلكتروني</a><a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a><a href="#top">العودة للأعلى <ArrowUpLeft size={15} /></a></div><div className="footer-meta">© {new Date().getFullYear()} REDRO<br />صنع في سوريا</div></footer>
      {detailProject && <div className="project-detail-overlay" role="presentation" onMouseDown={(event)=>{if(event.target===event.currentTarget)setDetailProject(null);}}>
        <section className="project-detail-modal" role="dialog" aria-modal="true" aria-labelledby="project-detail-title">
          <div className="project-detail-top"><span className="project-detail-kicker">REDRO / PROJECT FILE — {detailProject.number}</span><button type="button" className="icon-button project-detail-close" onClick={()=>setDetailProject(null)} aria-label="إغلاق التفاصيل"><X size={19}/></button></div>
          <div className="project-detail-art"><span className={`project-detail-emblem project-${detailProject.accent}`}>{detailProject.accent==="os"?"OS":detailProject.accent==="cash"?"AC":detailProject.accent==="connect"?"↗":"R."}</span><span className="project-detail-watermark">REDRO</span></div>
          <span className="project-detail-category">{detailProject.category}</span><h2 id="project-detail-title">{detailProject.title}</h2><p className="project-detail-overview">{detailProject.overview}</p>
          <div className="project-detail-focus"><h3>محاور المشروع</h3>{detailProject.focus.map((item,index)=><div key={item}><span>0{index+1}</span>{item}</div>)}</div>
          <div className="project-detail-bottom"><span><i/> {detailProject.status}</span><a href={detailProject.href} target={detailProject.href.startsWith("http")?"_blank":undefined} rel={detailProject.href.startsWith("http")?"noreferrer":undefined}>{detailProject.action}<ArrowUpLeft size={16}/></a></div>
        </section>
      </div>}
      {commandOpen && <div className="command-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setCommandOpen(false); }}>
        <section className="command-panel" role="dialog" aria-modal="true" aria-label="البحث والتنقل السريع">
          <div className="command-search"><span aria-hidden="true">⌕</span><input autoFocus value={commandQuery} onChange={(event) => setCommandQuery(event.target.value)} placeholder="ابحث عن قسم أو مشروع..." aria-label="ابحث عن قسم أو مشروع" /><kbd>ESC</kbd></div>
          <div className="command-results">
            <p className="command-label">الأقسام</p>
            {[["top","الرئيسية"],["about","عنّي"],["work","المشاريع"],["process","طريقة العمل"],["pricing","الأسعار"],["capabilities","المهارات"],["stack","الأدوات"],["contact","تواصل"]].filter(([id,label]) => label.toLowerCase().includes(commandQuery.toLowerCase()) || id.includes(commandQuery.toLowerCase())).map(([id,label]) => <button key={id} onClick={() => { document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); setCommandOpen(false); }}><span>{label}</span><small>انتقال إلى القسم</small><ChevronLeft size={16}/></button>)}
            <p className="command-label">المشاريع</p>
            {projects.filter((project) => [project.title,project.category,project.description].join(" ").toLowerCase().includes(commandQuery.toLowerCase())).map((project) => <button key={project.id} onClick={() => { setExpandedProject(project.id); document.getElementById("work")?.scrollIntoView({behavior:"smooth"}); setCommandOpen(false); }}><span>{project.title}</span><small>{project.category}</small><ChevronLeft size={16}/></button>)}
            {commandQuery && ![...projects.map((p)=>p.title+" "+p.category+" "+p.description), "الرئيسية عنّي المشاريع طريقة العمل الأسعار المهارات الأدوات تواصل"].join(" ").toLowerCase().includes(commandQuery.toLowerCase()) && <p className="command-empty">لا توجد نتائج مطابقة. جرّب كلمة أخرى.</p>}
          </div>
          <div className="command-footer"><span>تنقّل أسرع داخل Redro Portfolio</span><span><kbd>Ctrl</kbd> + <kbd>K</kbd></span></div>
        </section>
      </div>}
      <button className={`back-to-top ${showTopButton ? "is-visible" : ""}`} type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="العودة إلى أعلى الصفحة"><ArrowUp size={18} /></button>
    </main>
  );
}
