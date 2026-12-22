import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpLeft, ArrowUpRight, ArrowUp, GitBranch, Mail, Menu, Search, X, Sun, Moon, ChevronLeft, Code2, Layers3, Monitor, ExternalLink, Sparkles } from "lucide-react";

const githubUrl = "https://github.com/mhamedshasho";
const emailUrl = "mailto:mhamedshasho2010@gmail.com";
const cashLogo = "https://raw.githubusercontent.com/mhamedshasho/Aleppo-center/main/logo.png";
const projects = [
 {id:"store",number:"01",title:"Redro Store",category:"منصة تطبيقات وأدوات",description:"مساحة تجمع التطبيقات والأدوات التي تُبنى تحت هوية Redro.",overview:"منصة مركزية لاستكشاف التطبيقات والأدوات التي تصدر ضمن منظومة Redro، مع تجربة واضحة للوصول إلى المنتجات.",focus:["تنظيم المنتجات الرقمية","تجربة تصفح مباشرة","هوية موحدة لمنظومة Redro"],status:"قيد التطوير المستمر",href:"https://redro-store-app.vercel.app/",action:"زيارة المتجر",image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85",accent:"store"},
 {id:"os",number:"02",title:"Redro OS",category:"نظام تشغيل",description:"توزيعة Linux سورية تركز على سهولة الاستخدام وهوية Redro.",overview:"توزيعة Linux بهوية سورية وتجربة مألوفة للمستخدمين الجدد على Linux، مع اعتماد Arch Linux أساساً لإصدار Core وCore Light.",focus:["Arch Linux كأساس","KDE Plasma وتجربة مألوفة","نسخة Core ونسخة Core Light"],status:"قيد البناء",href:"https://github.com/mhamedshasho/Redro-os-",action:"مستودع المشروع",image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",accent:"os"},
 {id:"cash",number:"03",title:"Aleppo Center Cash",category:"إدارة ومحاسبة",description:"برنامج لإدارة العمل اليومي والفواتير ومساحات العمل المشتركة.",overview:"برنامج يساعد الأعمال الصغيرة على تنظيم الفواتير والعمليات اليومية، مع دعم مساحات العمل المشتركة بين أعضاء الفريق.",focus:["إنشاء وإدارة الفواتير","مساحات عمل مشتركة","تنظيم العمليات اليومية"],status:"منتج قيد التطوير",href:"https://github.com/mhamedshasho/Aleppo-center",action:"مستودع المشروع",image:cashLogo,accent:"cash"}
];
const capabilities=[
 {number:"01",title:"تطوير البرمجيات",body:"مواقع وتطبيقات وأدوات رقمية تبدأ من مشكلة حقيقية وتنتهي بتجربة واضحة وسريعة.",icon:Code2},
 {number:"02",title:"هندسة المنتجات",body:"من الفكرة والهيكل إلى الواجهة والتجربة، مع اهتمام بالتفاصيل وسهولة الاستخدام.",icon:Layers3},
 {number:"03",title:"التصميم والإنتاج",body:"تجهيز ملفات الطباعة والتغليف والقص باستخدام أدوات متخصصة.",icon:Monitor}
];
const pricing=[
 {number:"01",title:"موقع شخصي",price:"$15",note:"هوية واضحة وحضور رقمي يعبّر عنك.",items:["صفحة تعريفية متجاوبة","تصميم مخصص وبسيط","روابط التواصل الأساسية"]},
 {number:"02",title:"تطبيق معهد",price:"$30",note:"بداية عملية لمعهد يريد تنظيم حضوره الرقمي.",items:["واجهة متجاوبة للمعهد","صفحات الخدمات والمعلومات","تجربة استخدام مرتبة وواضحة"]},
 {number:"03",title:"مبادرة مجتمعية",price:"$0",note:"حلول مفيدة تبقى قريبة من الناس.",items:["تقييم المشكلة والفكرة","حل أولي قابل للتجربة","بدون رسوم على العمل المجتمعي"]}
];
const skillGroups=[
 {title:"تطوير الويب",items:["HTML","CSS","JavaScript","React"]},
 {title:"البرمجة والأدوات",items:["C++","Git & GitHub"]},
 {title:"الأنظمة",items:["Linux"]},
 {title:"التصميم والإنتاج",items:["UI / UX","CorelDRAW","EngView","Packmage"]}
];
const nav=[["/","الرئيسية"],["/about","عنّي"],["/projects","المشاريع"],["/services","الخدمات"],["/skills","المهارات"],["/contact","تواصل"]];
const pageTitles={"/":"الرئيسية","/about":"عنّي","/projects":"المشاريع","/services":"الخدمات","/skills":"المهارات","/contact":"تواصل"};
function ProjectCard({project}) {
 return <article className={`visual-project-card visual-${project.accent}`}>
  <a className="visual-project-image" href={`/projects/${project.id}`}><img src={project.image} alt={project.title} loading="lazy"/><span className="image-overlay"/><span className="image-number">{project.number} / 03</span><span className="image-open"><ArrowUpLeft size={20}/></span></a>
  <div className="visual-project-content"><span className="visual-eyebrow">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><a className="visual-text-link" href={`/projects/${project.id}`}>اكتشف المشروع <ArrowUpLeft size={16}/></a></div>
 </article>
}
function App() {
 const [path,setPath]=useState(window.location.pathname.replace(/\/$/,"")||"/");
 const [theme,setTheme]=useState(()=>{try{return localStorage.getItem("redro-portfolio-theme")||"dark"}catch{return "dark"}});
 const [sidebarOpen,setSidebarOpen]=useState(false);
 const [commandOpen,setCommandOpen]=useState(false);
 const [query,setQuery]=useState("");
 const [showTop,setShowTop]=useState(false);
 const navigate=(url)=>{window.history.pushState({}, "", url);setPath(url.replace(/\/$/,"")||"/");setSidebarOpen(false);setCommandOpen(false);setQuery("");window.scrollTo({top:0,behavior:"smooth"});};
 useEffect(()=>{const pop=()=>{setPath(window.location.pathname.replace(/\/$/,"")||"/");setSidebarOpen(false)};window.addEventListener("popstate",pop);return()=>window.removeEventListener("popstate",pop)},[]);
 useEffect(()=>{document.documentElement.dataset.theme=theme;document.querySelector('meta[name="theme-color"]')?.setAttribute("content",theme==="dark"?"#111111":"#f1eee8");try{localStorage.setItem("redro-portfolio-theme",theme)}catch{}},[theme]);
 useEffect(()=>{const fn=()=>setShowTop(window.scrollY>450);window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn)},[]);
 useEffect(()=>{const fn=e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setCommandOpen(v=>!v)}if(e.key==="Escape"){setCommandOpen(false);setSidebarOpen(false)}};window.addEventListener("keydown",fn);return()=>window.removeEventListener("keydown",fn)},[]);
 useEffect(()=>{document.body.style.overflow=sidebarOpen||commandOpen?"hidden":"";return()=>{document.body.style.overflow=""}},[sidebarOpen,commandOpen]);
 const go=(e,url)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate(url)};
 const link=(url,label,cls="")=><a href={url} className={cls} onClick={e=>go(e,url)}>{label}</a>;
 const currentProject=path.startsWith("/projects/")?projects.find(p=>p.id===path.split("/")[2]):null;
 let content;
 if(path==="/"||path===""){
  content=<>
   <section className="visual-hero section-pad"><div className="visual-hero-copy"><span className="visual-eyebrow"><i/> مطوّر مستقل ومؤسس Redro · سوريا</span><h1>أحوّل الأفكار<br/><em>إلى منتجات حيّة.</em></h1><p>أنا محمد شاشو، طالب تقنيات حاسوب ومطوّر مستقل. أبني تجارب رقمية عملية تجمع بين التقنية والهوية والتصميم.</p><div className="visual-hero-actions">{link("/projects",<>استكشف المشاريع <ArrowUpLeft size={18}/></>,"button button-solid")}{link("/about",<>قصتي باختصار <ArrowUpRight size={16}/></>,"visual-text-link")}</div><div className="visual-hero-stats"><span><b>03</b> مشاريع رئيسية</span><span><b>01</b> رؤية: بناء منتجات مفيدة</span></div></div><div className="visual-hero-photo"><img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=90" alt="مساحة عمل لتطوير البرمجيات"/><div className="photo-glass-card"><span className="photo-card-mark">R.</span><div><b>REDRO STUDIO</b><small>Independent digital maker</small></div></div><span className="photo-caption">BUILD WITH PURPOSE / 2026</span></div></section>
   <section className="visual-section section-pad"><div className="visual-section-heading"><div><span className="visual-eyebrow">مختارات من العمل / 01</span><h2>مشاريع لها <em>هدف.</em></h2></div>{link("/projects",<>كل المشاريع <ArrowUpLeft size={17}/></>,"visual-text-link")}</div><div className="visual-project-grid">{projects.map(p=><ProjectCard key={p.id} project={p}/>)}</div></section>
   <section className="visual-about-strip section-pad"><div><span className="visual-eyebrow">من أنا / 02</span><h2>التقنية ليست غاية،<br/><em>بل وسيلة لصنع شيء مفيد.</em></h2></div><div><p>أعمل على منتجات رقمية مستقلة، وأهتم بأن تكون الفكرة واضحة والتجربة سهلة وقابلة للتطور.</p>{link("/about",<>اقرأ المزيد عنّي <ArrowUpLeft size={17}/></>,"visual-text-link")}</div></section>
   <section className="visual-contact-cta section-pad"><span className="visual-eyebrow">لديك فكرة؟</span><h2>لنحوّلها إلى<br/><em>شيء حقيقي.</em></h2>{link("/contact",<>ابدأ محادثة <ArrowUpLeft size={18}/></>,"button button-dark")}</section>
  </>;
 } else if(path==="/about"){
  content=<PageIntro eyebrow="01 / ABOUT" title={<>من الفكرة إلى<br/><em>شيء يستخدمه الناس.</em></>} lead="أنا محمد شاشو، طالب تقنيات حاسوب ومطوّر مستقل من سوريا، ومؤسس Redro." image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85"><div className="visual-prose"><p>Redro مساحة أعمل من خلالها على تحويل الأفكار إلى تطبيقات وأدوات رقمية عملية. أتعامل مع كل مشروع كفرصة للتعلّم والتحسين، مع اهتمام خاص بالتفاصيل وسهولة الاستخدام والاستقلالية التقنية.</p><p>لا أبحث عن التعقيد؛ أبحث عن فكرة واضحة ومنتج يعرف لماذا وُجد. أفضّل البناء التدريجي، واختيار الأدوات المناسبة، وتقديم تجربة صادقة للمستخدم.</p></div><div className="visual-values"><article><b>01</b><h3>الوضوح</h3><p>كل قرار يبدأ بفهم المشكلة.</p></article><article><b>02</b><h3>الاستقلالية</h3><p>أتعلم وأبني وأطوّر باستمرار.</p></article><article><b>03</b><h3>الفائدة</h3><p>المنتج الجيد يحل حاجة حقيقية.</p></article></div></PageIntro>;
 } else if(path==="/projects"){
  content=<PageIntro eyebrow="02 / SELECTED WORK" title={<>أعمال تتحول<br/><em>إلى تجارب حقيقية.</em></>} lead="هذه المشاريع التي أعمل على تطويرها ضمن منظومة Redro. افتح أي مشروع لعرض قصته وتفاصيله."><div className="visual-project-grid visual-project-grid-page">{projects.map(p=><ProjectCard key={p.id} project={p}/>)}</div></PageIntro>;
 } else if(currentProject){
  content=<PageIntro eyebrow={`PROJECT FILE / ${currentProject.number}`} title={<>{currentProject.title}<br/><em>{currentProject.category}</em></>} lead={currentProject.overview} image={currentProject.image} imageAlt={currentProject.title}><div className="visual-project-detail"><div><span className="visual-eyebrow">محاور المشروع</span>{currentProject.focus.map((f,i)=><div className="visual-focus-row" key={f}><b>0{i+1}</b>{f}</div>)}</div><div className="visual-status"><span className="visual-eyebrow">الحالة الحالية</span><p>{currentProject.status}</p><a className="button button-solid" href={currentProject.href} target="_blank" rel="noreferrer">{currentProject.action} <ExternalLink size={16}/></a></div></div>{link("/projects",<>العودة إلى المشاريع <ArrowUpRight size={16}/></>,"visual-text-link")}</PageIntro>;
 } else if(path==="/services"){
  content=<PageIntro eyebrow="03 / SERVICES" title={<>خدمات واضحة<br/><em>ونطاق عمل مفهوم.</em></>} lead="بدايات عملية للمواقع والتطبيقات الصغيرة، مع اتفاق واضح على المطلوب قبل التنفيذ."><div className="visual-price-grid">{pricing.map((p,i)=><article className={i===1?"visual-price-card is-featured":"visual-price-card"} key={p.number}><span className="visual-eyebrow">{p.number} / {p.title}</span><h3>{p.price}<small> USD</small></h3><p>{p.note}</p><ul>{p.items.map(x=><li key={x}>＋ {x}</li>)}</ul>{link("/contact",<>ناقش مشروعك <ArrowUpLeft size={16}/></>,"visual-text-link")}</article>)}</div><div className="visual-capabilities"><h2>ما الذي أعمل عليه؟</h2>{capabilities.map(c=><article key={c.number}><c.icon size={22}/><div><h3>{c.title}</h3><p>{c.body}</p></div></article>)}</div></PageIntro>;
 } else if(path==="/skills"){
  content=<PageIntro eyebrow="04 / TOOLKIT" title={<>أدوات أتقنها<br/><em>وأواصل استكشافها.</em></>} lead="مجموعة الأدوات والتقنيات التي أستخدمها في البناء والتصميم والإنتاج."><div className="visual-skill-grid">{skillGroups.map((g,i)=><article key={g.title}><span>0{i+1}</span><h3>{g.title}</h3><div>{g.items.map(x=><b key={x}>{x}</b>)}</div></article>)}</div></PageIntro>;
 } else if(path==="/contact"){
  content=<PageIntro eyebrow="05 / CONTACT" title={<>لديك فكرة تستحق<br/><em>أن ترى النور؟</em></>} lead="أرحب بالأفكار الجادة، الملاحظات، وفرص التعاون التقني."><div className="visual-contact-panel"><a href={emailUrl}><Mail size={22}/><span><small>البريد الإلكتروني</small><b>mhamedshasho2010@gmail.com</b></span><ArrowUpLeft/></a><a href={githubUrl} target="_blank" rel="noreferrer"><GitBranch size={22}/><span><small>المشاريع والمستودعات</small><b>GitHub / mhamedshasho</b></span><ArrowUpLeft/></a></div></PageIntro>;
 } else {
  content=<PageIntro eyebrow="404 / NOT FOUND" title={<>هذه الصفحة<br/><em>غير موجودة.</em></>} lead="قد يكون الرابط قديماً أو تمت كتابة العنوان بشكل غير صحيح.">{link("/",<>العودة للرئيسية <ArrowUpLeft size={17}/></>,"button button-solid")}</PageIntro>;
 }
 return <main className="site-shell" dir="rtl" data-theme={theme}>
  <div className="scroll-progress"/><div className={`sidebar-scrim ${sidebarOpen?"is-open":""}`} onClick={()=>setSidebarOpen(false)}/>
  <aside className={`glass-sidebar ${sidebarOpen?"is-open":""}`} aria-label="القائمة الجانبية" aria-hidden={!sidebarOpen}><div className="sidebar-head"><a className="brand" href="/" onClick={e=>go(e,"/")}><span className="brand-mark">R<span>.</span></span><span className="brand-name">REDRO</span></a><button className="icon-button sidebar-close" onClick={()=>setSidebarOpen(false)} aria-label="إغلاق القائمة"><X size={19}/></button></div><div className="sidebar-profile"><span className="profile-orb">R.</span><div><strong>محمد شاشو</strong><small>مؤسس Redro · سوريا</small></div></div><span className="sidebar-caption">استكشف الموقع</span><nav className="sidebar-nav">{nav.map(([url,label],i)=><a key={url} className={path===url||(url==="/projects"&&path.startsWith("/projects/"))?"is-active":""} href={url} onClick={e=>go(e,url)}><span className="sidebar-index">{String(i+1).padStart(2,"0")}</span>{label}<ChevronLeft size={15}/></a>)}</nav><div className="sidebar-bottom"><span className="sidebar-status"/> متاح للأفكار والتعاون</div></aside>
  <nav className="topbar" aria-label="التنقل الرئيسي"><a className="brand" href="/" onClick={e=>go(e,"/")}><span className="brand-mark">R<span>.</span></span><span className="brand-name">REDRO</span></a><div className="topbar-tools"><button className="icon-button menu-trigger" onClick={()=>setSidebarOpen(true)} aria-label="فتح القائمة"><Menu size={20}/><span>القائمة</span></button><button className="command-trigger" onClick={()=>setCommandOpen(true)}><Search size={16}/><span>بحث سريع</span><kbd>⌘ K</kbd></button><button className="theme-toggle" onClick={()=>setTheme(theme==="dark"?"light":"dark")} aria-label="تبديل المظهر">{theme==="dark"?<Sun size={17}/>:<Moon size={17}/>}<span>{theme==="dark"?"Light":"Dark"}</span></button></div></nav>
  <div className="visual-page-content" key={path}>{content}</div>
  <footer className="footer section-pad"><div className="footer-brand"><span className="brand-mark">R<span>.</span></span><span>استقلالية بالتوجه.<br/>Redro بالتصميم.</span></div><div className="footer-links">{nav.slice(1).map(([url,label])=><a key={url} href={url} onClick={e=>go(e,url)}>{label}</a>)}</div><div className="footer-meta">© {new Date().getFullYear()} REDRO<br/>صنع في سوريا</div></footer>
  {commandOpen&&<div className="command-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCommandOpen(false)}}><section className="command-panel" role="dialog" aria-modal="true" aria-label="البحث والتنقل"><div className="command-search"><Search size={18}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن صفحة أو مشروع..."/><kbd>ESC</kbd></div><div className="command-results"><p className="command-label">الصفحات</p>{nav.filter(([url,label])=>label.includes(query)).map(([url,label])=><button key={url} onClick={()=>navigate(url)}><span>{label}</span><small>{url}</small><ChevronLeft size={16}/></button>)}<p className="command-label">المشاريع</p>{projects.filter(p=>(p.title+" "+p.category).toLowerCase().includes(query.toLowerCase())).map(p=><button key={p.id} onClick={()=>navigate("/projects/"+p.id)}><span>{p.title}</span><small>{p.category}</small><ChevronLeft size={16}/></button>)}</div></section></div>}
  <button className={`back-to-top ${showTop?"is-visible":""}`} onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="العودة للأعلى"><ArrowUp size={18}/></button>
 </main>;
}
function PageIntro({eyebrow,title,lead,image,imageAlt="صورة توضيحية",children}) {
 return <section className="visual-inner-page section-pad"><div className="visual-page-heading"><span className="visual-eyebrow">{eyebrow}</span><h1>{title}</h1><p>{lead}</p></div>{image&&<div className="visual-inner-image"><img src={image} alt={imageAlt} loading="lazy"/></div>}<div className="visual-inner-content">{children}</div></section>;
}
function ProjectCard({project}) {
 return <article className={`visual-project-card visual-${project.accent}`}><a className="visual-project-image" href={`/projects/${project.id}`}><img src={project.image} alt={project.title} loading="lazy"/><span className="image-overlay"/><span className="image-number">{project.number} / 03</span><span className="image-open"><ArrowUpLeft size={20}/></span></a><div className="visual-project-content"><span className="visual-eyebrow">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><a className="visual-text-link" href={`/projects/${project.id}`}>اكتشف المشروع <ArrowUpLeft size={16}/></a></div></article>;
}
export default App;
