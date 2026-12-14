import { useEffect } from "react";
import { ArrowDownLeft, ArrowUpLeft, ArrowUpRight, GitBranch, Mail } from "lucide-react";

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

const pricing = [
  { number: "01", title: "موقع شخصي", price: "$15", note: "هوية واضحة وحضور رقمي يعبّر عنك.", items: ["صفحة تعريفية متجاوبة", "تصميم مخصص وبسيط", "روابط التواصل الأساسية"] },
  { number: "02", title: "تطبيق معهد", price: "$30", note: "بداية عملية لمعهد يريد تنظيم حضوره الرقمي.", items: ["واجهة متجاوبة للمعهد", "صفحات الخدمات والمعلومات", "تجربة استخدام مرتبة وواضحة"] },
  { number: "03", title: "إصلاح مشكلة مجتمعية", price: "$0", note: "لأن الحلول المفيدة يجب أن تبقى قريبة من الناس.", items: ["تقييم المشكلة والفكرة", "حل أولي قابل للتجربة", "بدون رسوم على العمل المجتمعي"] },
];

export default function App() {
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
    <main className="site-shell" dir="rtl">
      <nav className="topbar" aria-label="التنقل الرئيسي">
        <a className="brand" href="#top" aria-label="Redro الصفحة الرئيسية">
          <span className="brand-mark">R<span>.</span></span>
          <span className="brand-name">REDRO</span>
        </a>
        <div className="nav-links">
          <a href="#about">عنّي</a>
          <a href="#work">ما أبنيه</a>
          <a href="#pricing">الأسعار</a>
          <a href="#contact">تواصل</a>
        </div>
        <a className="language-switch" href="#english">EN <ArrowUpLeft size={14} /></a>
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
        <a className="store-card" href={storeUrl} target="_blank" rel="noreferrer">
          <div className="store-card-top"><span>REDRO STORE</span><span className="card-arrow"><ArrowUpLeft size={22} /></span></div>
          <div className="store-card-main"><div className="store-emblem">R.</div><div><h3>أول محطة في<br />النظام.</h3><p>اكتشف التطبيقات والأدوات التي أبنيها تحت اسم Redro.</p></div></div>
          <div className="store-card-bottom"><span>زيارة المتجر</span><span>redro-store-app.vercel.app</span></div>
        </a>
      </section>

      <section className="process section-pad reveal">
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

      <section className="capabilities section-pad section-lime reveal">
        <div className="section-label dark-label"><span>05 — كيف أعمل</span><span>وضوح قبل كل شيء</span></div>
        <div className="capability-list">{capabilities.map((item) => <article className="capability" key={item.number}><span className="cap-number">{item.number}</span><h3>{item.title}</h3><p>{item.body}</p><ArrowUpLeft className="cap-arrow" size={22} /></article>)}</div>
      </section>

      <section className="stack section-pad reveal" id="stack">
        <div className="section-label"><span>06 — الأدوات</span><span>ما أستخدمه وأستكشفه</span></div>
        <div className="stack-grid"><h2>الأدوات تتغير.<br /><span>حبّ البناء ثابت.</span></h2><div className="tags">{stack.map((item) => <span key={item} className="tag">{item}</span>)}</div></div>
      </section>

      <section className="contact section-pad section-paper reveal" id="contact">
        <div className="contact-inner"><div className="section-label"><span>07 — لنبدأ</span><span>متاح للأفكار الجادة</span></div><h2>لديك فكرة<br /><span>تستحق التنفيذ؟</span></h2><p>أرحب بالأفكار الجادة، الملاحظات، وفرص التعاون التقني.</p><div className="contact-actions"><a className="button button-dark" href={emailUrl}><Mail size={18} /> راسلني</a><a className="button button-outline" href={githubUrl} target="_blank" rel="noreferrer"><GitBranch size={18} /> GitHub</a></div></div><div className="contact-mark" aria-hidden="true">R<span>.</span></div>
      </section>

      <footer className="footer section-pad"><div className="footer-brand"><span className="brand-mark">R<span>.</span></span><span>استقلالية بالتوجه.<br />Redro بالتصميم.</span></div><div className="footer-links"><a href={emailUrl}>البريد الإلكتروني</a><a href={githubUrl} target="_blank" rel="noreferrer">GitHub</a><a href="#top">العودة للأعلى <ArrowUpLeft size={15} /></a></div><div className="footer-meta">© 2025 REDRO<br />صنع في سوريا</div></footer>
    </main>
  );
}
