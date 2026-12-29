/*
  PERSONALIZE THIS FILE:
  1) Replace "Your Name" with your preferred public name.
  2) Add your real email and GitHub profile.
  3) Verify your university, degree, dates and course list before publishing.
*/
const PROFILE = {
  name: "MAROUF ZAKARYA",
  email: "zakaryamarouf0@gmai.com",
 github: "https://github.com/zakarya-mar",
  location: "Algeria"
};

const translations = {
  en: {
    navAbout:"About",navEducation:"Education",navCourses:"Courses",navProjects:"Projects",navSkills:"Skills",navContact:"Contact",
    heroEyebrow:"NETWORKS & TELECOMMUNICATIONS",heroHello:"Hello, I'm",heroRole:"Networks and Telecommunications Student",
    heroDescription:"I am building my academic and technical journey through networking, telecommunications, programming and connected systems.",
    heroProjects:"Explore my work",heroContact:"Get in touch",location:"Algeria",field:"Networks & Telecommunications",
    statEducation:"Academic journey",statProjects:"Selected projects",statSkills:"Technical skills",statLanguages:"Bilingual portfolio",
    aboutEyebrow:"INTRODUCTION",aboutTitle:"About me",aboutLead:"A curious learner focused on communication networks and modern technologies.",
    aboutText:"I am a student in Networks and Telecommunications. This portfolio brings together my academic background, the courses I have studied, practical work, projects and technical skills. I am interested in understanding how systems communicate and how connected technologies can solve real-world problems.",
    editNote:"Personalize this paragraph with your own story, interests and career goals.",
    educationEyebrow:"MY BACKGROUND",educationTitle:"Academic journey",educationDate:"2025 — 2026 · EDIT IF NEEDED",
    educationDegree:"Master's studies — Networks and Telecommunications",educationInstitution:"University / Faculty — Constantine, Algeria",
    educationDescription:"Add your official university name, degree title, academic years, and current status.",
    previousDate:"PREVIOUS STUDIES",previousDegree:"Bachelor's degree — Add your exact specialization",
    previousInstitution:"University and graduation year",previousDescription:"Add the details of your previous university studies.",
    coursesEyebrow:"WHAT I HAVE LEARNED",coursesTitle:"Courses & subjects",
    coursesIntro:"Organize your university subjects by academic year and semester. Replace these examples with the exact titles from your transcripts.",
    filterAll:"All",filterNetworks:"Networks",filterTelecom:"Telecommunications",filterComputing:"Computing & tools",
    course1:"Computer Networks",course1Desc:"Network architecture, addressing and communication.",
    course2:"Digital Communications",course2Desc:"Digital signals and communication systems.",
    course3:"Signal Processing",course3Desc:"Signal analysis and digital filtering using MATLAB.",
    course4:"Network Technologies",course4Desc:"Switching, VLANs, trunking and network configuration.",
    course5:"Internet of Things",course5Desc:"Connected devices, sensors, cloud and IoT platforms.",
    course6:"VoIP & SIP",course6Desc:"Voice over IP and session signaling concepts.",
    tagNetworks:"Networks",tagTelecom:"Telecommunications",tagComputing:"Computing & tools",
    courseNote:"These are starter topics based on practical areas you have discussed. Confirm that each one is an official course in your curriculum before publishing.",
    projectsEyebrow:"PRACTICE & EXPERIENCE",projectsTitle:"Selected projects",
    projectsIntro:"A selection of academic labs and projects. Add a short report, screenshots or a GitHub repository link to each project.",
    project1:"Solar Panel Monitoring with IoT",project1Desc:"Monitoring solar-panel conditions using ESP32, sensors, Wokwi and Node-RED.",
    project2:"VLAN & Trunk Network Lab",project2Desc:"Configuring logical network segmentation and trunk links in Cisco Packet Tracer.",
    project3:"Digital Signal Processing",project3Desc:"Practical signal-processing exercises, including digital filtering with MATLAB.",
    project4:"VoIP Signaling Analysis",project4Desc:"Studying SIP call signaling and examining network traffic with Wireshark.",
    project5:"Digital Signatures & Cryptography",project5Desc:"Implementing and studying RSA, ElGamal and digital-signature verification exercises.",
    project6:"Your next project",project6Desc:"Add another university project, internship, research topic or practical assignment.",
    projectLink:"Project details",tagToAdd:"To be completed",skillsEyebrow:"TOOLS & KNOW-HOW",skillsTitle:"Technical skills",
    skillGroup1:"Networking & systems",skillGroup2:"Programming & tools",skillGroup3:"IoT & embedded systems",
    skillsNote:"Keep only skills you can explain and demonstrate. Add your level or evidence where possible.",
    contactEyebrow:"LET'S CONNECT",contactTitle:"Have a project or opportunity?",
    contactText:"Feel free to contact me for academic collaboration, internships or professional opportunities.",
    emailButton:"Email me ↗",cvButton:"View CV (PDF) ↗",
    contactNote:"Replace the sample email and GitHub profile in script.js. Add your CV as assets/CV.pdf when ready.",
    footerText:"Designed as a personal academic portfolio.",backTop:"Back to top ↑"
  },
  fr: {
    navAbout:"À propos",navEducation:"Formation",navCourses:"Cours",navProjects:"Projets",navSkills:"Compétences",navContact:"Contact",
    heroEyebrow:"RÉSEAUX & TÉLÉCOMMUNICATIONS",heroHello:"Bonjour, je suis",heroRole:"Étudiant en réseaux et télécommunications",
    heroDescription:"Je construis mon parcours académique et technique autour des réseaux, des télécommunications, de la programmation et des systèmes connectés.",
    heroProjects:"Découvrir mes travaux",heroContact:"Me contacter",location:"Algérie",field:"Réseaux & télécommunications",
    statEducation:"Parcours académique",statProjects:"Projets sélectionnés",statSkills:"Compétences techniques",statLanguages:"Portfolio bilingue",
    aboutEyebrow:"INTRODUCTION",aboutTitle:"À propos de moi",aboutLead:"Un apprenant curieux, intéressé par les réseaux de communication et les technologies modernes.",
    aboutText:"Je suis étudiant en réseaux et télécommunications. Ce portfolio rassemble mon parcours académique, les matières étudiées, mes travaux pratiques, mes projets et mes compétences techniques. Je m'intéresse au fonctionnement des communications entre systèmes et aux solutions apportées par les technologies connectées.",
    editNote:"Personnalisez ce paragraphe avec votre parcours, vos centres d'intérêt et vos objectifs professionnels.",
    educationEyebrow:"MON PARCOURS",educationTitle:"Parcours académique",educationDate:"2025 — 2026 · À MODIFIER SI NÉCESSAIRE",
    educationDegree:"Études de Master — Réseaux et télécommunications",educationInstitution:"Université / Faculté — Constantine, Algérie",
    educationDescription:"Ajoutez le nom officiel de votre université, l'intitulé du diplôme, les années d'études et votre situation actuelle.",
    previousDate:"ÉTUDES PRÉCÉDENTES",previousDegree:"Licence — Ajoutez votre spécialité exacte",
    previousInstitution:"Université et année d'obtention",previousDescription:"Ajoutez les informations concernant vos études universitaires précédentes.",
    coursesEyebrow:"MES ACQUIS",coursesTitle:"Cours et matières",
    coursesIntro:"Organisez les matières par année universitaire et semestre. Remplacez ces exemples par les intitulés exacts de vos relevés de notes.",
    filterAll:"Tout",filterNetworks:"Réseaux",filterTelecom:"Télécommunications",filterComputing:"Informatique et outils",
    course1:"Réseaux informatiques",course1Desc:"Architecture des réseaux, adressage et communication.",
    course2:"Communications numériques",course2Desc:"Signaux numériques et systèmes de communication.",
    course3:"Traitement du signal",course3Desc:"Analyse des signaux et filtrage numérique avec MATLAB.",
    course4:"Technologies des réseaux",course4Desc:"Commutation, VLAN, trunking et configuration réseau.",
    course5:"Internet des objets",course5Desc:"Objets connectés, capteurs, cloud et plateformes IoT.",
    course6:"VoIP et SIP",course6Desc:"Voix sur IP et signalisation des sessions.",
    tagNetworks:"Réseaux",tagTelecom:"Télécommunications",tagComputing:"Informatique et outils",
    courseNote:"Ces thèmes de départ sont basés sur des domaines pratiques évoqués. Vérifiez qu'il s'agit bien de matières officielles de votre programme avant publication.",
    projectsEyebrow:"PRATIQUE & EXPÉRIENCE",projectsTitle:"Projets sélectionnés",
    projectsIntro:"Une sélection de travaux pratiques et de projets académiques. Ajoutez un rapport, des captures d'écran ou un lien GitHub à chaque projet.",
    project1:"Supervision d'un panneau solaire par IoT",project1Desc:"Suivi des conditions d'un panneau solaire avec ESP32, capteurs, Wokwi et Node-RED.",
    project2:"TP réseau VLAN et trunk",project2Desc:"Configuration de la segmentation logique et des liaisons trunk avec Cisco Packet Tracer.",
    project3:"Traitement numérique du signal",project3Desc:"Travaux pratiques de traitement du signal, notamment le filtrage numérique avec MATLAB.",
    project4:"Analyse de la signalisation VoIP",project4Desc:"Étude de la signalisation SIP et analyse du trafic réseau avec Wireshark.",
    project5:"Signatures numériques et cryptographie",project5Desc:"Étude et mise en œuvre d'exercices RSA, ElGamal et de vérification de signatures numériques.",
    project6:"Votre prochain projet",project6Desc:"Ajoutez un autre projet universitaire, stage, sujet de recherche ou travail pratique.",
    projectLink:"Détails du projet",tagToAdd:"À compléter",skillsEyebrow:"OUTILS & SAVOIR-FAIRE",skillsTitle:"Compétences techniques",
    skillGroup1:"Réseaux et systèmes",skillGroup2:"Programmation et outils",skillGroup3:"IoT et systèmes embarqués",
    skillsNote:"Conservez uniquement les compétences que vous pouvez expliquer et démontrer. Précisez votre niveau ou ajoutez des preuves si possible.",
    contactEyebrow:"RESTONS EN CONTACT",contactTitle:"Un projet ou une opportunité ?",
    contactText:"N'hésitez pas à me contacter pour une collaboration académique, un stage ou une opportunité professionnelle.",
    emailButton:"M'envoyer un e-mail ↗",cvButton:"Voir le CV (PDF) ↗",
    contactNote:"Remplacez l'adresse e-mail et le profil GitHub d'exemple dans script.js. Ajoutez votre CV sous assets/CV.pdf lorsque vous serez prêt.",
    footerText:"Conçu comme un portfolio académique personnel.",backTop:"Retour en haut ↑"
  }
};

let currentLanguage = "en";

function setLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.getElementById("languageToggle").textContent = language === "en" ? "FR" : "EN";
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("heroName").textContent = PROFILE.name;
  document.getElementById("footerName").textContent = PROFILE.name;
  document.getElementById("emailLink").href = `mailto:${PROFILE.email}`;
  document.getElementById("githubLink").href = PROFILE.github;
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  document.getElementById("languageToggle").addEventListener("click", () => {
    setLanguage(currentLanguage === "en" ? "fr" : "en");
  });

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });

  document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll(".course-card").forEach(card => {
        card.hidden = filter !== "all" && card.dataset.category !== filter;
      });
    });
  });

  setLanguage("en");
});
