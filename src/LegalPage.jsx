import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./legal.css";

const DOCUMENTS = {
  privacy: {
    ar: ["سياسة الخصوصية", "كيف نتعامل مع المعلومات التي تختار مشاركتها."],
    en: ["Privacy policy", "How information you choose to share is handled."],
    sections: [
      ["المعلومات التي نتلقاها", "لا يحتوي الموقع حالياً على حسابات أو نماذج إرسال أو نظام دفع. إذا تواصلت عبر البريد الإلكتروني أو واتساب، فسنتلقى المعلومات التي تختار إرسالها، مثل اسمك وعنوان التواصل ومحتوى رسالتك."],
      ["الغرض من الاستخدام", "تُستخدم الرسائل للرد على الاستفسارات ومناقشة طلبات العمل والتعاون ومتابعة التواصل المرتبط بها فقط."],
      ["النماذج والموافقة", "لا توجد حالياً نماذج داخل الموقع. إذا أُضيف نموذج مستقبلاً، فسيطلب الحد الأدنى من البيانات الضرورية، وسيعرض سبب جمعها بوضوح، ولن تُفعّل موافقة اختيارية مسبقاً أو تُربط بإرسال غير ضروري."],
      ["التضمينات والخدمات الخارجية", "لا توجد حالياً مشغلات فيديو أو خرائط أو أدوات تواصل مضمّنة داخل الصفحات. توجد روابط خارجية وصور وخطوط قد يحمّلها المتصفح مباشرة من مزوديها، وتخضع طلباتها لسياساتهم."],
      ["تقليل البيانات والاحتفاظ بها", "لا نطلب بيانات لا نحتاجها. تجنب إرسال كلمات المرور أو بيانات الدفع أو المعلومات الحساسة. تُحتفظ بالمراسلات للمدة اللازمة للرد وإدارة العلاقة أو للوفاء بالتزامات قانونية، ثم تُحذف عندما لا تعود هناك حاجة مشروعة للاحتفاظ بها."],
      ["المشاركة مع أطراف أخرى", "لا نبيع بياناتك ولا نؤجرها. عند استخدامك روابط البريد أو واتساب أو GitHub، تنتقل إلى خدمات مستقلة تخضع لسياساتها الخاصة. لا نتحكم في ممارسات تلك الخدمات."],
      ["بيانات الجهة المشغلة", "الموقع ملف أعمال شخصي باسم محمد شاشو، ويستخدم REDRO كهوية للمشاريع. الموقع يذكر حلب، سوريا كموقع تعريفي، ولا يدّعي وجود شركة مسجلة أو عنوان تجاري مستقل. للتواصل: mhamedshasho2010@gmail.com أو واتساب +963995960632."],
      ["التحليلات والتتبع", "لا يحمّل الموقع حالياً أدوات تحليلات أو إعلانات سلوكية معروفة، ولا ننشئ ملفات تعريف إعلانية؛ لذلك لا توجد أداة تحليل تحتاج إلى إيقاف حالياً. إذا أضيفت أدوات تحليل مستقبلية، فسيتم تحديث هذه السياسة وتوفير خيار رفضها قبل تشغيل أي أدوات غير ضرورية حيثما يقتضي القانون."],
      ["حقوقك وطلبات الخصوصية", "يمكنك طلب معرفة ما شاركته معنا أو تصحيحه أو حذفه، مع مراعاة أي التزام قانوني بالاحتفاظ به. راسلنا على mhamedshasho2010@gmail.com."],
      ["الأطفال والقاصرون", "الموقع ليس مصمماً لجمع بيانات الأطفال. لا ترسل معلومات شخصية عن شخص آخر دون إذنه أو أساس قانوني مناسب."],
      ["التحديثات والتواصل", "قد تتغير هذه السياسة عند تغير الموقع أو المتطلبات القانونية. سيظهر تاريخ آخر تحديث في هذه الصفحة. للاستفسارات: mhamedshasho2010@gmail.com."]
    ],
    enSections: [
      ["Information we receive", "The site currently has no accounts, submission forms, or payment system. If you contact us by email or WhatsApp, we receive the information you choose to send, such as your name, contact details, and message."],
      ["Purpose", "Messages are used to answer enquiries, discuss project or collaboration requests, and manage related communication."],
      ["Forms and consent", "There are currently no forms on this website. If a form is added, it will request only necessary information, explain why it is collected, and will not use pre-ticked optional consent or make unrelated consent a condition of submission."],
      ["Embeds and external services", "There are currently no embedded video players, maps, or communication widgets. The site does contain external links and may load images and fonts directly from providers; those requests are governed by their policies."],
      ["Data minimisation and retention", "We do not ask for data we do not need. Do not send passwords, payment credentials, or sensitive information. Correspondence is kept only as long as needed to respond, manage the relationship, or meet legal obligations, then deleted when there is no legitimate need to retain it."],
      ["Sharing", "We do not sell or rent personal data. Email, WhatsApp, and GitHub links lead to independent services governed by their own policies. We do not control those services' practices."],
      ["Operator details", "This is a personal portfolio for Mohamed Shasho, using REDRO as a project identity. Aleppo, Syria is shown as a general location. The site does not claim to be a registered company or a separate commercial establishment. Contact: mhamedshasho2010@gmail.com or WhatsApp +963995960632."],
      ["Analytics and tracking", "The site currently does not load known analytics tools or behavioural advertising technologies and does not build advertising profiles, so there is currently no analytics tool to opt out of. If analytics are introduced later, this policy will be updated and an opt-out will be provided before non-essential analytics run where required by law."],
      ["Your privacy requests", "You may ask what information you shared with us, request correction, or request deletion, subject to legal retention duties. Contact mhamedshasho2010@gmail.com."],
      ["Children", "The site is not designed to collect children's personal information. Do not submit another person's personal information without their permission or an appropriate legal basis."],
      ["Updates and contact", "This policy may change when the site or legal requirements change. The latest update date appears on this page. Contact: mhamedshasho2010@gmail.com."]
    ]
  },
  terms: {
    ar: ["شروط الاستخدام", "قواعد واضحة لاستخدام الموقع والتواصل بشأن الخدمات."],
    en: ["Terms of service", "Clear rules for using this website and enquiring about services."],
    sections: [
      ["طبيعة الموقع", "هذا موقع تعريفي لعرض المشاريع والمعلومات ووسائل التواصل. لا ينشئ تصفح الموقع وحده عقداً لتقديم خدمة أو شراء منتج."],
      ["المشاريع والمحتوى", "تُعرض المشاريع لأغراض التعريف. قد تتغير الميزات أو الروابط أو حالة المشاريع، ولا نضمن توافر المواقع والخدمات الخارجية أو استمرارها."],
      ["المراجعات والادعاءات", "لا يعرض الموقع حالياً تقييمات أو شهادات عملاء. أوصاف المشاريع تعكس معلومات تعريفية عن العمل ولا تمثل ضماناً لنتائج أو أداء محدد، ولا ننشر أرقاماً أو شهادات اعتماد دون أساس يمكن التحقق منه."],
      ["طلبات الخدمات والأسعار", "أي وصف أو سعر منشور هو نقطة بداية للنقاش وليس عرضاً ملزماً بحد ذاته. لا يبدأ العمل إلا بعد اتفاق مكتوب يحدد النطاق والتسليم والمدة والسعر وطريقة الدفع وأي شروط خاصة. الأسعار المعروضة بالدولار للتوضيح، والدفع للخدمات يكون بالليرة السورية حصراً وفق سعر الصرف الذي يتفق عليه الطرفان كتابةً قبل بدء العمل."],
      ["الملكية الفكرية", "تعود حقوق الشعارات والنصوص والتصاميم والأعمال إلى أصحابها المعنيين. لا يجوز نسخ مواد الموقع أو إعادة استخدامها تجارياً دون إذن صاحب الحق. الصور الحالية تُحمّل من CDN الخاص بـ Unsplash؛ لا ندّعي ملكيتها، وتخضع الصور الفردية لترخيص صاحبها وشروط Unsplash. يجب التحقق من صفحة كل صورة وترخيصها قبل إعادة استخدامها."],
      ["الاستخدام المقبول", "لا تستخدم الموقع لإرسال محتوى غير قانوني أو مسيء أو لانتهاك حقوق الآخرين أو محاولة تعطيل الموقع أو الوصول غير المصرح به."],
      ["روابط وخدمات خارجية", "الروابط الخارجية مقدمة للتسهيل فقط. استخدامك لها يخضع لشروط وسياسات الجهات المشغلة لها."],
      ["حدود المعلومات", "نبذل جهداً معقولاً لإبقاء المعلومات واضحة ومحدثة، لكن الموقع يقدم معلومات عامة ولا يقدم ضماناً بأن كل معلومة خالية من الأخطاء أو مناسبة لكل حالة. لا تحد هذه الشروط من أي حق لا يسمح القانون باستبعاده."],
      ["القانون والاختصاص", "تخضع أي خدمة فعلية لاتفاقها المكتوب والقواعد الإلزامية المطبقة على الأطراف. لا تحدد هذه الصفحة قانوناً حاكماً أو محكمة مختصة قبل التحقق من مكان إقامة الأطراف وطبيعة النشاط والقوانين المحلية ذات الصلة."]
    ],
    enSections: [
      ["Nature of this website", "This is an informational portfolio showing projects, information, and contact methods. Merely browsing the site does not create a service contract or purchase."],
      ["Projects and content", "Projects are displayed for information. Features, links, and project status may change; availability or continuity of external websites and services is not guaranteed."],
      ["Reviews and claims", "The site currently does not publish customer ratings or testimonials. Project descriptions are informational and do not guarantee specific results or performance. We do not publish metrics or certifications without a verifiable basis."],
      ["Service enquiries and pricing", "Any description or listed price is a starting point for discussion, not a binding offer by itself. Work begins only after a written agreement defines scope, deliverables, timing, price, payment method, and any special terms. Prices may be displayed in USD for reference; payment for services is in Syrian pounds only, using the exchange rate agreed in writing by both parties before work begins."],
      ["Intellectual property", "Rights in logos, text, designs, and projects belong to their respective owners. Do not copy or commercially reuse site materials without the rights holder's permission. Current photographs are loaded from the Unsplash CDN; we do not claim ownership of them. Individual images remain subject to their creator's licence and Unsplash terms. Verify each image source and licence before reusing it."],
      ["Acceptable use", "Do not use the site to send unlawful or abusive content, infringe others' rights, disrupt the site, or attempt unauthorised access."],
      ["External services", "External links are provided for convenience. Your use of them is governed by the terms and policies of their operators."],
      ["Information disclaimer", "Reasonable efforts are made to keep information clear and current, but this site provides general information and does not warrant that every item is error-free or suitable for every situation. Nothing here excludes rights that cannot legally be excluded."],
      ["Law and jurisdiction", "Any actual service is subject to its written agreement and mandatory rules applicable to the parties. This page does not select governing law or courts before the parties' locations, activity, and relevant local laws have been verified."]
    ]
  },
  cookies: {
    ar: ["سياسة ملفات تعريف الارتباط", "ما الذي يخزّنه الموقع، وما الذي لا يستخدمه."],
    en: ["Cookie policy", "What this website stores and what it does not use."],
    sections: [
      ["الوضع الحالي", "لا يستخدم الموقع حالياً ملفات تعريف ارتباط إعلانية أو تحليلات أو تتبعاً عبر المواقع. لا توجد أدوات إعلانية أو ملفات تعريف لبناء سلوك المستخدم."],
      ["التخزين المحلي", "قد يحفظ المتصفح تفضيلات تقنية أساسية مثل اللغة أو المظهر إذا أضيف هذا السلوك مستقبلاً. التخزين المحلي في المتصفح ليس ملف تعريف ارتباط، ويمكنك حذفه من إعدادات المتصفح."],
      ["الصور والخطوط الخارجية", "قد يطلب المتصفح صوراً مستضافة على Unsplash وخطوطاً من Google Fonts. عند تحميلها، قد تتلقى تلك الجهات بيانات تقنية مثل عنوان IP ونوع المتصفح وفق سياساتها. لا نضع هذه الملفات على أنها ملفات تعريف ارتباط صادرة عن هذا الموقع."],
      ["الاختيارات", "بما أن الموقع لا يشغّل حالياً ملفات تتبع أو تحليلات غير ضرورية، فلا يحتاج إلى موافقة تسويقية لتلك الأدوات. إذا تغير ذلك، سنطلب الاختيار المناسب قبل تشغيلها حيثما يقتضي القانون."],
      ["إدارة المتصفح", "يمكنك حظر ملفات تعريف الارتباط أو حذف بيانات المواقع من إعدادات المتصفح. قد يؤثر الحظر على وظائف بعض المواقع الخارجية."]
    ],
    enSections: [
      ["Current setup", "The site currently does not use advertising cookies, analytics cookies, or cross-site tracking. It does not run advertising tools or behavioural profiling."],
      ["Local storage", "The browser may store basic technical preferences, such as language or appearance, if this functionality is introduced later. Browser local storage is not a cookie and can be cleared in browser settings."],
      ["External images and fonts", "The browser may request images hosted by Unsplash and fonts from Google Fonts. When loaded, those providers may receive technical data such as your IP address and browser type under their own policies. These are not represented as cookies set by this website."],
      ["Your choices", "Because the site currently does not run non-essential tracking or analytics cookies, marketing consent for those tools is not required. If this changes, an appropriate choice will be requested before they run where required by law."],
      ["Browser controls", "You can block cookies or clear site data in your browser settings. Blocking may affect functions on some external websites."]
    ]
  },
  accessibility: {
    ar: ["إمكانية الوصول", "نهدف إلى جعل الموقع قابلاً للاستخدام عبر لوحة المفاتيح وقارئات الشاشة ومختلف الشاشات."],
    en: ["Accessibility", "We aim to make this website usable with keyboards, screen readers, and different screen sizes."],
    sections: [
      ["التنقل بلوحة المفاتيح", "يمكن الوصول إلى الروابط والأزرار وعناصر التحكم باستخدام لوحة المفاتيح. يظهر مؤشر تركيز واضح، ويمكن استخدام مفتاح Escape لإغلاق قائمة الهاتف."],
      ["النصوص البديلة", "تحتوي الصور المهمة على نصوص بديلة تصف غرضها أو محتواها. الصور الزخرفية لا ينبغي أن تكرر معلومات النص المحيط."],
      ["التباين والقراءة", "نستخدم ألواناً ذات تباين واضح وأحجام نص قابلة للقراءة، مع الحفاظ على وضوح الروابط وحالات التركيز."],
      ["الحركة", "يحترم الموقع إعداد تقليل الحركة في النظام، كما أن الانتقال التلقائي للشرائح متوقف ويمكن تغيير الشريحة يدوياً."],
      ["التحسين المستمر", "قد لا تكون كل أجزاء الموقع متوافقة تماماً مع جميع التقنيات المساعدة. إذا واجهت عائقاً، أرسل وصف الصفحة والمشكلة إلى mhamedshasho2010@gmail.com وسنعمل على معالجتها."]
    ],
    enSections: [
      ["Keyboard navigation", "Links, buttons, and controls are keyboard accessible. A visible focus indicator is provided, and Escape can close the mobile navigation."],
      ["Alternative text", "Meaningful images have alternative text describing their purpose or content. Decorative images should not repeat nearby text."],
      ["Contrast and readability", "We use clear text contrast, readable type sizes, and visible link and focus states."],
      ["Motion", "The site respects the operating system's reduced-motion preference. Automatic slide rotation is disabled; slides can be changed manually."],
      ["Ongoing improvements", "Some parts may not yet work perfectly with every assistive technology. If you encounter a barrier, email the page and issue description to mhamedshasho2010@gmail.com so it can be reviewed."]
    ]
  },
  refunds: {
    ar: ["سياسة الاسترداد", "كيف تُعالج المدفوعات والإلغاء عند الاتفاق على خدمة."],
    en: ["Refund policy", "How payments and cancellations are handled when a service is agreed."],
    sections: [
      ["المدفوعات عبر الموقع", "لا يجمع هذا الموقع مدفوعات ولا يحتوي على سلة شراء أو بوابة دفع. لا ترسل بيانات بطاقتك أو بياناتك المصرفية عبر الموقع."],
      ["الاتفاق قبل الدفع", "قبل أي دفعة، يجب توثيق نطاق العمل والمخرجات والمواعيد والمبلغ والعملة ومراحل الدفع وشروط الإلغاء والاسترداد كتابةً. الدفع للخدمات يكون بالليرة السورية حصراً وفق سعر الصرف المتفق عليه كتابةً."],
      ["الإلغاء والاسترداد", "إذا تم الاتفاق على خدمة مدفوعة، تُعالج طلبات الإلغاء أو الاسترداد وفق الاتفاق المكتوب، والعمل المنجز فعلياً، وأي حقوق إلزامية يمنحها القانون المعمول به. لا تهدف هذه السياسة إلى إسقاط أي حق قانوني للمستهلك."],
      ["طلب المراجعة", "أرسل تفاصيل الطلب والمراسلات ذات الصلة إلى mhamedshasho2010@gmail.com. لا ترسل معلومات مالية حساسة."]
    ],
    enSections: [
      ["Payments on this website", "This website does not collect payments and has no checkout or payment gateway. Do not send card or banking credentials through the site."],
      ["Agreement before payment", "Before any payment, the scope, deliverables, dates, amount, currency, payment milestones, cancellation terms, and refund terms must be recorded in writing. Service payments are in Syrian pounds only, using the exchange rate agreed in writing."],
      ["Cancellations and refunds", "For an agreed paid service, cancellation and refund requests are handled under the written agreement, work actually completed, and any mandatory rights provided by applicable law. This policy is not intended to waive statutory consumer rights."],
      ["Request a review", "Send the relevant order details and correspondence to mhamedshasho2010@gmail.com. Do not send sensitive financial information."]
    ]
  }
};

const TITLES = ["privacy", "terms", "cookies", "refunds", "accessibility"];
const LABELS = {
  ar: { privacy: "الخصوصية", terms: "الشروط", cookies: "ملفات الارتباط", refunds: "الاسترداد", accessibility: "إمكانية الوصول", back: "العودة إلى الموقع", updated: "آخر تحديث: 25 ديسمبر 2026", contact: "للاستفسارات", note: "هذه معلومات عامة وليست استشارة قانونية أو تأكيداً للامتثال. يجب مراجعتها وفق القوانين الإلزامية في سوريا وأي بلد تُقدَّم فيه الخدمات أو يُستهدف فيه العملاء، وكذلك مكان إقامة الزائر، قبل الاعتماد عليها." },
  en: { privacy: "Privacy", terms: "Terms", cookies: "Cookies", refunds: "Refunds", accessibility: "Accessibility", back: "Back to website", updated: "Last updated: 25 December 2026", contact: "Questions", note: "This is general information, not legal advice or a compliance certification. Review it against mandatory laws in Syria and every country where services are offered or customers are targeted, as well as the visitor’s place of residence, before relying on it legally." }
};

export default function LegalPage({ type }) {
  const [english, setEnglish] = useState(() => document.documentElement.lang === "en");
  const doc = DOCUMENTS[type] || DOCUMENTS.privacy;
  const labels = LABELS[english ? "en" : "ar"];
  const heading = doc[english ? "en" : "ar"];
  const sections = english ? doc.enSections : doc.sections;
  useEffect(() => {
    document.title = heading[0] + " — REDRO";
    document.documentElement.lang = english ? "en" : "ar";
    document.documentElement.dir = english ? "ltr" : "rtl";
  }, [english, heading]);
  return <main className="legal-page" dir={english ? "ltr" : "rtl"}>
    <div className="legal-topbar">
      <a className="legal-wordmark" href="/">REDRO</a>
      <div className="legal-top-actions"><button className="legal-language" type="button" onClick={() => setEnglish(value => !value)} aria-label={english ? "Switch language to Arabic" : "Switch language to English"}>{english ? "عربي" : "EN"}</button><a className="legal-back" href="/">{labels.back}<ArrowLeft size={16}/></a></div>
    </div>
    <article className="legal-content">
      <p className="legal-eyebrow">REDRO / LEGAL</p>
      <h1>{heading[0]}</h1>
      <p className="legal-lead">{heading[1]}</p>
      <p className="legal-updated">{labels.updated}</p>
      {sections.map(([title, body], index) => <section className="legal-section" key={title}>
        <span className="legal-index">{String(index + 1).padStart(2, "0")}</span>
        <div><h2>{title}</h2><p>{body}</p></div>
      </section>)}
      <aside className="legal-note">{labels.note}</aside>
      <div className="legal-contact"><h2>{labels.contact}</h2><a href="mailto:mhamedshasho2010@gmail.com">mhamedshasho2010@gmail.com <ArrowUpRight size={15}/></a></div>
      <nav className="legal-nav" aria-label={english ? "Legal pages" : "الصفحات القانونية"}>
        {TITLES.filter(item => item !== type).map(item => <a href={"/" + (item === "privacy" ? "privacy-policy" : item === "terms" ? "terms-of-service" : item === "cookies" ? "cookie-policy" : item === "refunds" ? "refund-policy" : "accessibility")} key={item}>{labels[item]}</a>)}
      </nav>
    </article>
  </main>;
}
