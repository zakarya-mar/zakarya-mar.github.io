const PROFILE = {
  name: "MAROUF ZAKARYA",
  email: "zakaryamarouf0@gmail.com",
  github: "https://github.com/zakarya-mar",
  location: "Algeria"
};

const translations = {
  en: {
    navAbout:"About",navEducation:"Education",navCourses:"Courses",navProjects:"Projects",navSkills:"Skills",navContact:"Contact",
    heroEyebrow:"NETWORKS & TELECOMMUNICATIONS",heroHello:"Hello, I'm",heroRole:"Master 2 Student in Networks and Telecommunications",
    heroDescription:"I am a Master 2 student in Networks and Telecommunications at Frères Mentouri University Constantine 1, interested in communication networks, modern technologies, programming and connected systems.",
    heroProjects:"Explore My Projects ↗",heroContact:"Get in Touch",location:"Algeria",field:"Networks & Telecommunications",
    statEducation:"University degrees",statProjects:"Selected projects",statSkills:"Technical skills",statLanguages:"Trilingual portfolio",
    aboutEyebrow:"INTRODUCTION",aboutTitle:"About Me",aboutLead:"I am focused on communication networks and modern technologies.",
    aboutText:"My academic focus is on communication networks, telecommunications and modern technologies. This portfolio presents my education, university courses, academic projects and technical skills.",
    educationEyebrow:"MY BACKGROUND",educationTitle:"Academic Journey",educationDate:"2026 — 2027",educationDegree:"Master 2 — Networks and Telecommunications",
    educationInstitution:"Frères Mentouri University Constantine 1, Algeria",educationStatus:"Currently Studying",previousDate:"PREVIOUS STUDIES",
    previousDegree:"Bachelor's Degree in Telecommunications",previousInstitution:"Frères Mentouri University Constantine 1, Algeria — 2025",previousStatus:"Graduated",
    coursesEyebrow:"WHAT I HAVE LEARNED",coursesTitle:"Academic Courses",coursesIntro:"Main subjects from my university studies.",
    filterAll:"All",filterNetworks:"Networks",filterTelecom:"Telecommunications",filterComputing:"Computing & tools",
    course1:"Computer Networks",course1Desc:"Network architecture, addressing and communication.",course2:"Digital Communications",course2Desc:"Digital signals and communication systems.",
    course3:"Signal Processing",course3Desc:"Signal analysis and digital filtering using MATLAB.",course4:"Network Technologies",course4Desc:"Switching, VLANs, trunking and network configuration.",
    course5:"Internet of Things",course5Desc:"Connected devices, sensors, cloud and IoT platforms.",course6:"VoIP & SIP",course6Desc:"Voice over IP and session signaling concepts.",
    course7:"AI & Machine Learning",course7Desc:"Foundations of artificial intelligence and machine learning.",course8:"Technologies du Web",course8Desc:"Web technologies and development fundamentals.",
    course9:"Reverse Engineering",course9Desc:"Reverse engineering concepts and analysis.",course10:"Cryptography & Security",course10Desc:"Cryptographic methods and information security.",
    course11:"Wireless Networks",course11Desc:"Wireless communication and network technologies.",
    tagNetworks:"Networks",tagTelecom:"Telecommunications",tagComputing:"Computing & tools",
    projectsEyebrow:"PRACTICE & EXPERIENCE",projectsTitle:"Selected Projects",projectsIntro:"A selection of academic labs and projects.",
    project1:"Solar Panel Monitoring with IoT",project1Desc:"Monitoring solar-panel conditions using ESP32, sensors, Wokwi and Node-RED.",
    project2:"VLAN & Trunk Network Lab",project2Desc:"Configuring logical network segmentation and trunk links in Cisco Packet Tracer.",
    project3:"Digital Signal Processing",project3Desc:"Practical signal-processing exercises, including digital filtering with MATLAB.",
    project4:"VoIP Signaling Analysis",project4Desc:"Studying SIP call signaling and examining network traffic with Wireshark.",
    project5:"Digital Signatures & Cryptography",project5Desc:"Implementing and studying RSA, ElGamal and digital-signature verification exercises.",
    projectLink:"Project details ↗",skillsEyebrow:"TOOLS & KNOW-HOW",skillsTitle:"Technical Skills",skillGroup1:"Networking & systems",skillGroup2:"Programming & tools",skillGroup3:"IoT & embedded systems",
    contactEyebrow:"LET'S CONNECT",contactTitle:"Have a Project or Opportunity?",contactText:"Feel free to contact me for academic collaboration, internships or professional opportunities.",
    emailButton:"Email Me ↗",footerText:"Designed as a personal academic portfolio.",backTop:"Back to Top ↑",rights:"All Rights Reserved."
  },
  fr: {
    navAbout:"À propos",navEducation:"Formation",navCourses:"Cours",navProjects:"Projets",navSkills:"Compétences",navContact:"Contact",
    heroEyebrow:"RÉSEAUX & TÉLÉCOMMUNICATIONS",heroHello:"Bonjour, je suis",heroRole:"Étudiant en Master 2 — Réseaux et Télécommunications",
    heroDescription:"Je suis étudiant en Master 2 Réseaux et Télécommunications à l’Université Frères Mentouri Constantine 1. Je m’intéresse aux réseaux de communication, aux technologies modernes, à la programmation et aux systèmes connectés.",
    heroProjects:"Découvrir mes projets ↗",heroContact:"Me contacter",location:"Algérie",field:"Réseaux & télécommunications",
    statEducation:"Diplômes universitaires",statProjects:"Projets sélectionnés",statSkills:"Compétences techniques",statLanguages:"Portfolio trilingue",
    aboutEyebrow:"INTRODUCTION",aboutTitle:"À propos de moi",aboutLead:"Je m’intéresse aux réseaux de communication et aux technologies modernes.",
    aboutText:"Mon parcours académique est axé sur les réseaux de communication, les télécommunications et les technologies modernes. Ce portfolio présente ma formation, mes matières universitaires, mes projets académiques et mes compétences techniques.",
    educationEyebrow:"MON PARCOURS",educationTitle:"Parcours académique",educationDate:"2026 — 2027",educationDegree:"Master 2 — Réseaux et Télécommunications",
    educationInstitution:"Université Frères Mentouri Constantine 1, Algérie",educationStatus:"En cours",previousDate:"ÉTUDES ANTÉRIEURES",
    previousDegree:"Licence en Télécommunications",previousInstitution:"Université Frères Mentouri Constantine 1, Algérie — 2025",previousStatus:"Diplôme obtenu",
    coursesEyebrow:"MES ACQUIS",coursesTitle:"Cours universitaires",coursesIntro:"Principales matières de mes études universitaires.",
    filterAll:"Tout",filterNetworks:"Réseaux",filterTelecom:"Télécommunications",filterComputing:"Informatique et outils",
    course1:"Réseaux informatiques",course1Desc:"Architecture des réseaux, adressage et communication.",course2:"Communications numériques",course2Desc:"Signaux numériques et systèmes de communication.",
    course3:"Traitement du signal",course3Desc:"Analyse des signaux et filtrage numérique avec MATLAB.",course4:"Technologies des réseaux",course4Desc:"Commutation, VLAN, trunking et configuration réseau.",
    course5:"Internet des objets",course5Desc:"Objets connectés, capteurs, cloud et plateformes IoT.",course6:"VoIP et SIP",course6Desc:"Voix sur IP et signalisation des sessions.",
    course7:"IA et apprentissage automatique",course7Desc:"Bases de l’intelligence artificielle et de l’apprentissage automatique.",course8:"Technologies du Web",course8Desc:"Technologies Web et fondamentaux du développement.",
    course9:"Reverse Engineering",course9Desc:"Concepts et méthodes de rétro-ingénierie.",course10:"Cryptographie et sécurité",course10Desc:"Méthodes cryptographiques et sécurité de l’information.",
    course11:"Réseaux sans fil",course11Desc:"Communication sans fil et technologies réseau.",
    tagNetworks:"Réseaux",tagTelecom:"Télécommunications",tagComputing:"Informatique et outils",
    projectsEyebrow:"PRATIQUE & EXPÉRIENCE",projectsTitle:"Projets sélectionnés",projectsIntro:"Une sélection de travaux pratiques et de projets académiques.",
    project1:"Supervision d’un panneau solaire par IoT",project1Desc:"Suivi des conditions d’un panneau solaire avec ESP32, capteurs, Wokwi et Node-RED.",
    project2:"TP réseau VLAN et trunk",project2Desc:"Configuration de la segmentation logique et des liaisons trunk avec Cisco Packet Tracer.",
    project3:"Traitement numérique du signal",project3Desc:"Travaux pratiques de traitement du signal, notamment le filtrage numérique avec MATLAB.",
    project4:"Analyse de la signalisation VoIP",project4Desc:"Étude de la signalisation SIP et analyse du trafic réseau avec Wireshark.",
    project5:"Signatures numériques et cryptographie",project5Desc:"Étude et mise en œuvre d’exercices RSA, ElGamal et de vérification de signatures numériques.",
    projectLink:"Détails du projet ↗",skillsEyebrow:"OUTILS & SAVOIR-FAIRE",skillsTitle:"Compétences techniques",skillGroup1:"Réseaux et systèmes",skillGroup2:"Programmation et outils",skillGroup3:"IoT et systèmes embarqués",
    contactEyebrow:"RESTONS EN CONTACT",contactTitle:"Un projet ou une opportunité ?",contactText:"N’hésitez pas à me contacter pour une collaboration académique, un stage ou une opportunité professionnelle.",
    emailButton:"M’envoyer un e-mail ↗",footerText:"Conçu comme un portfolio académique personnel.",backTop:"Retour en haut ↑",rights:"Tous droits réservés."
  },
  ar: {
    navAbout:"نبذة عني",navEducation:"التعليم",navCourses:"المقررات",navProjects:"المشاريع",navSkills:"المهارات",navContact:"اتصل بي",
    heroEyebrow:"الشبكات والاتصالات",heroHello:"مرحبًا، أنا",heroRole:"طالب ماستر 2 في الشبكات والاتصالات",
    heroDescription:"أنا طالب ماستر 2 في الشبكات والاتصالات بجامعة الإخوة منتوري قسنطينة 1، أهتم بشبكات الاتصال والتقنيات الحديثة والبرمجة والأنظمة المتصلة.",
    heroProjects:"استكشف مشاريعي ↗",heroContact:"تواصل معي",location:"الجزائر",field:"الشبكات والاتصالات",
    statEducation:"شهادتان جامعيتان",statProjects:"مشاريع مختارة",statSkills:"مهارة تقنية",statLanguages:"موقع بثلاث لغات",
    aboutEyebrow:"مقدمة",aboutTitle:"نبذة عني",aboutLead:"أركز على شبكات الاتصال والتقنيات الحديثة.",
    aboutText:"يرتكز مساري الأكاديمي على شبكات الاتصال والاتصالات والتقنيات الحديثة. يعرض هذا الموقع مساري التعليمي والمقررات الجامعية والمشاريع الأكاديمية والمهارات التقنية.",
    educationEyebrow:"مساري التعليمي",educationTitle:"المسار الأكاديمي",educationDate:"2026 — 2027",educationDegree:"ماستر 2 — الشبكات والاتصالات",
    educationInstitution:"جامعة الإخوة منتوري قسنطينة 1، الجزائر",educationStatus:"أتابع الدراسة حاليًا",previousDate:"الدراسة السابقة",
    previousDegree:"ليسانس في الاتصالات",previousInstitution:"جامعة الإخوة منتوري قسنطينة 1، الجزائر — 2025",previousStatus:"متحصل على الشهادة",
    coursesEyebrow:"المعارف الجامعية",coursesTitle:"المقررات الدراسية",coursesIntro:"أهم المواد التي درستها خلال المسار الجامعي.",
    filterAll:"الكل",filterNetworks:"الشبكات",filterTelecom:"الاتصالات",filterComputing:"الإعلام الآلي والأدوات",
    course1:"شبكات الحاسوب",course1Desc:"بنية الشبكات والعنونة والاتصال.",course2:"الاتصالات الرقمية",course2Desc:"الإشارات الرقمية وأنظمة الاتصال.",
    course3:"معالجة الإشارات",course3Desc:"تحليل الإشارات والترشيح الرقمي باستخدام MATLAB.",course4:"تقنيات الشبكات",course4Desc:"التبديل وVLAN وTrunking وتهيئة الشبكات.",
    course5:"إنترنت الأشياء",course5Desc:"الأجهزة المتصلة والمستشعرات ومنصات إنترنت الأشياء.",course6:"VoIP وSIP",course6Desc:"الصوت عبر بروتوكول الإنترنت وإشارات الجلسات.",
    course7:"الذكاء الاصطناعي والتعلم الآلي",course7Desc:"أساسيات الذكاء الاصطناعي والتعلم الآلي.",course8:"تقنيات الويب — Technologies du Web",course8Desc:"تقنيات الويب وأساسيات تطوير تطبيقات الويب.",
    course9:"الهندسة العكسية",course9Desc:"مفاهيم وأساليب الهندسة العكسية والتحليل.",course10:"التشفير والأمن",course10Desc:"الأساليب التشفيرية وأمن المعلومات.",
    course11:"الشبكات اللاسلكية",course11Desc:"الاتصالات اللاسلكية وتقنيات الشبكات.",
    tagNetworks:"الشبكات",tagTelecom:"الاتصالات",tagComputing:"الإعلام الآلي والأدوات",
    projectsEyebrow:"التطبيق والخبرة",projectsTitle:"مشاريع مختارة",projectsIntro:"مجموعة من الأعمال التطبيقية والمشاريع الأكاديمية.",
    project1:"مراقبة الألواح الشمسية باستخدام إنترنت الأشياء",project1Desc:"مراقبة ظروف الألواح الشمسية باستخدام ESP32 والمستشعرات وWokwi وNode-RED.",
    project2:"مخبر شبكات VLAN وTrunk",project2Desc:"تهيئة تقسيم الشبكة والروابط باستخدام Cisco Packet Tracer.",
    project3:"معالجة الإشارات الرقمية",project3Desc:"أعمال تطبيقية في معالجة الإشارات، بما في ذلك الترشيح الرقمي باستخدام MATLAB.",
    project4:"تحليل إشارات VoIP",project4Desc:"دراسة إشارات SIP وتحليل حركة مرور الشبكة باستخدام Wireshark.",
    project5:"التوقيعات الرقمية والتشفير",project5Desc:"دراسة وتطبيق تمارين RSA وElGamal والتحقق من التوقيعات الرقمية.",
    projectLink:"تفاصيل المشروع ↗",skillsEyebrow:"الأدوات والمعارف",skillsTitle:"المهارات التقنية",skillGroup1:"الشبكات والأنظمة",skillGroup2:"البرمجة والأدوات",skillGroup3:"إنترنت الأشياء والأنظمة المضمنة",
    contactEyebrow:"لنتواصل",contactTitle:"هل لديك مشروع أو فرصة؟",contactText:"يمكنك التواصل معي بخصوص التعاون الأكاديمي أو فرص التدريب والعمل.",
    emailButton:"راسلني عبر البريد ↗",footerText:"موقع أكاديمي شخصي.",backTop:"العودة إلى الأعلى ↑",rights:"جميع الحقوق محفوظة."
  }
};

let currentLanguage = "en";

function setLanguage(language) {
  if (!translations[language]) language = "en";
  currentLanguage = language;
  try { localStorage.setItem("lang", language); } catch (error) {}
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(translations[language], key)) {
      element.textContent = translations[language][key];
    }
  });
  const order = ["en", "fr", "ar"];
  document.getElementById("languageToggle").textContent = order[(order.indexOf(language) + 1) % order.length].toUpperCase();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("heroName").textContent = PROFILE.name;
  document.getElementById("footerName").textContent = PROFILE.name;
  document.getElementById("emailLink").href = `mailto:${PROFILE.email}`;
  document.getElementById("githubLink").href = PROFILE.github;
  document.getElementById("currentYear").textContent = "2027";

  const languages = ["en", "fr", "ar"];
  document.getElementById("languageToggle").addEventListener("click", () => {
    setLanguage(languages[(languages.indexOf(currentLanguage) + 1) % languages.length]);
  });

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
  mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  }));

  document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".course-card").forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  }));

  let savedLanguage = "en";
  try { savedLanguage = localStorage.getItem("lang") || "en"; } catch (error) {}
  setLanguage(savedLanguage);

  const navLinks = document.querySelectorAll(".main-nav a");
  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
  }), { rootMargin: "-35% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));

  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".content-section, .quick-stats, .course-card, .project-card, .skill-group").forEach(element => {
    element.classList.add("reveal"); revealObserver.observe(element);
  });

  const backTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 500), { passive: true });
  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});
