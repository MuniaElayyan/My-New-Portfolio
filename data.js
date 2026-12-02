const D = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/";
const skills = [
  { n: "React", i: D + "react/react-original.svg", c: "#61DAFB" },
  { n: "JavaScript", i: D + "javascript/javascript-original.svg", c: "#F7DF1E" },
  { n: "Node.js", i: D + "nodejs/nodejs-original.svg", c: "#6CC24A" },
  { n: "Express.js", i: D + "express/express-original.svg", c: "#E8E8E8", inv: 1 },
  { n: "Supabase", i: D + "supabase/supabase-original.svg", c: "#3ECF8E" },
  { n: "PostgreSQL", i: D + "postgresql/postgresql-original.svg", c: "#4F8BC4" },
  { n: "SQL", fa: "fa-solid fa-database", c: "#F29111" },
  { n: "Vite", i: D + "vitejs/vitejs-original.svg", c: "#A78BFA" },
  { n: "Framer Motion", fa: "fa-solid fa-wand-magic-sparkles", c: "#FF4D9D" },
  { n: "REST APIs", fa: "fa-solid fa-plug", c: "#7DD3A8" },
  { n: "TypeScript", i: D + "typescript/typescript-original.svg", c: "#3A8DDE" },
  { n: "Next.js", i: D + "nextjs/nextjs-original.svg", c: "#F2F2F2", inv: 1 },
  { n: "HTML5", i: D + "html5/html5-original.svg", c: "#E96228" },
  { n: "CSS3", i: D + "css3/css3-original.svg", c: "#3C9CD7" },
  { n: "Tailwind CSS", i: D + "tailwindcss/tailwindcss-original.svg", c: "#38BDF8" },
  { n: "Bootstrap", i: D + "bootstrap/bootstrap-original.svg", c: "#9B6FD6" },
  { n: "Git", i: D + "git/git-original.svg", c: "#F05033" },
  { n: "GitHub", i: D + "github/github-original.svg", c: "#F2F2F2", inv: 1 },
  { n: "Java", i: D + "java/java-original.svg", c: "#E76F00" },
  { n: "C++", i: D + "cplusplus/cplusplus-original.svg", c: "#5C9BD6" },
  { n: "Python", i: D + "python/python-original.svg", c: "#FFD43B" }
];

const projects = [
  { fs: 1, name: "She Moda", tag: "Full-Stack · E-commerce", img: "assets/images/new/cover-shemoda.jpg",
    desc: "A women’s fashion store rebuilt as a full-stack application with a product catalog, shopping cart, and order totals.",
    url: "https://she-moda-a7qc.onrender.com" },
  { fs: 1, name: "EduHub", tag: "Full-Stack · Next.js", img: "assets/images/new/cover-eduhub.jpg",
    desc: "A “Teacher Operating System”: a bilingual (Arabic & English) workspace for subjects, classes, units, resources and planning, with an assistant that knows what the teacher teaches.",
    url: "https://nextjs-vert-iota.vercel.app/" },
  { fs: 1, name: "English Hub", tag: "Full-Stack · React · Vite · Supabase", img: "assets/images/new/cover-englishhub.jpg", video: "assets/video/promo.mp4", private: 1,
    desc: "A bilingual e-learning platform built for a teacher’s English classes, with an email-locked admin dashboard and Supabase backend. Kept private to protect the teacher’s material — watch the promo video." },
  { name: "Glowrie Beauty", tag: "Front-End · E-commerce", img: "assets/images/projects/00-glowrie-beauty-store.png",
    desc: "A beauty & cosmetics store with a curated catalog, shopping cart and an editorial-style experience.", url: "https://glowrie-beauty-unhurried.onrender.com" },
  { name: "Al-Nabdh Hospital", tag: "Front-End · Healthcare", img: "assets/images/projects/01-al-nabdh-hospital.jpg",
    desc: "A specialized cardiology hospital site with services, a medical staff directory and a staff login portal.", url: "https://muniaelayyan.github.io/Al-Nabdh-Specialized-Hospital-FINAL-/" },
  { name: "Sustainable Innovation Center", tag: "Front-End · Architecture", img: "assets/images/projects/02-sustainable-innovation-center.jpg",
    desc: "An architecture & engineering studio site showcasing services, projects and team profiles.", url: "https://muniaelayyan.github.io/sustainable-innovation-center/" },
  { name: "Basil & Vine Restaurant", tag: "Front-End · Restaurant", img: "assets/images/projects/03-basil-vine-restaurant.jpg",
    desc: "A multi-page fine-dining website with menu, gallery and table reservations.", url: "https://muniaelayyan.github.io/basil-vine-restaurant/" },
  { name: "Olive Beauty", tag: "Front-End · Skincare", img: "assets/images/projects/04-olive-beauty.jpg",
    desc: "A natural skincare store with a product catalog, admin dashboard and inventory tools.", url: "https://muniaelayyan.github.io/Olive-Beauty/index.html" },
  { name: "CSE Memory Game", tag: "Front-End · Game", img: "assets/images/new/cover-memory.jpg",
    desc: "A card-matching memory game made for the CSE Club — flip the cards and match every pair as fast as you can.", url: "https://muniaelayyan.github.io/CSE_Memory_Game/" },
  { name: "Capsule Game", tag: "Front-End · Game", img: "assets/images/new/cover-capsule.jpg",
    desc: "An Arabic attention game: watch the red capsule, follow it through the shuffle, then pick it within 6 seconds — with a leaderboard.", url: "https://muniaelayyan.github.io/capsule-game/" }
];

const N = "assets/images/new/", A = "assets/images/achievements/";
const achievements = [
  { t: "Event Team Leader — NawrasEDU", img: N + "hero-card.jpg", logo: A + "nawrasedu-logo.png",
    d: "Leading the Event Team at NawrasEDU: planning events, coordinating positions and following up daily progress with the team.", url: "https://www.instagram.com/nawras_edu" },
  { t: "Flasha Ambassador", img: N + "ach-flasha.jpg", logo: A + "flasha-logo.jpeg",
    d: "Selected as an official ambassador of Flasha Academy at Palestine Technical University – Kadoorie after a competitive interview.", url: "https://www.instagram.com/flasha.academy" },
  { t: "ENG4YOU University Ambassador", img: N + "ach-eng4you.jpg", logo: A + "eng4you-logo.png",
    d: "Chosen for Cohort 01 of the ENG4YOU Ambassador Program, representing Computer Engineering at PTUK and building leadership and communication skills.", url: "https://www.instagram.com/eng4you.world/" },
  { t: "CSE Club Member — PR & Event Management", img: N + "ach-cse-club.jpg", logo: A + "cseclub-logo.png",
    d: "Featured member of the Computer Systems Engineering Club at PTUK, contributing to the Public Relations and Event Management committee.", url: "https://www.instagram.com/cseclub.ptuk" }
];

const C = "assets/certificates/images/";
const certs = [
  { t: "Front-End Training — 280 Hours", o: "BinX Tech · Certificate of Completion", f: N + "ach-binx-cert.jpg" },
  { t: "Intro to Programming — Nanodegree", o: "Udacity × Google · Palestine Launchpad", f: C + "01-udacity-intro-to-programming.png" },
  { t: "One Million Prompters Initiative", o: "Dubai Future Foundation", f: C + "02-dubai-1-million-prompters.png" },
  { t: "Introduction to AI Engineering", o: "Kernel", f: C + "03-kernel-ai-engineering-intro.png" },
  { t: "AI Foundations & MVP Bootcamp", o: "BinX Tech", f: C + "05-binx-ai-foundations-mvp-bootcamp.png" },
  { t: "Data Science & Analytics", o: "HP LIFE", f: C + "04-hp-life-data-science-analytics.png" },
  { t: "Web Development Boot Camp", o: "CSE Club PTUK", f: C + "28-cse-web-dev-bootcamp.jpg" },
  { t: "Python Programming (40h)", o: "CSE Club PTUK", f: C + "07-cse-python-programming.png" },
  { t: "Java & OOP (50h)", o: "Training Program", f: C + "08-java-oop.jpg" },
  { t: "Data Structures (36h)", o: "Training Program", f: C + "09-data-structures.jpg" },
  { t: "Intro to ASP.NET Core Back-End", o: "Flasha Academy", f: C + "32-flasha-aspnet-core-intro.png" }
];

/* Built-in answers used when the AI server is offline. Same mini-markup as the AI: **bold**, "- " bullets, [text](url), [[skills: ..]], [[contact]] */
const faq = [
  [/contact|email|hire|reach|message|intern|collab|social|instagram|linkedin|github|link|follow/i, "📬 **Let’s connect!**\n[[contact]]"],
  [/cert|course|training|binx|hours/i, "🎓 **50+ certificates** — highlights:\n- 🌐 **Front-End:** BinX 400h, DevCity track, Udacity × Google\n- 🤖 **AI & Data:** Dubai Future Foundation, Kernel, HP LIFE, Qafza\n- ☁️ **Cloud & Back-End:** Flasha (ASP.NET Core, Cloud)\n- 🔐 **Security:** ENG4YOU, Flasha\n- 🧠 **CS basics:** Java & OOP, Data Structures, Python"],
  [/skill|stack|tech|know|react|node|supabase|sql|language/i, "💻 **Munia’s stack**\n[[skills: React, JavaScript, TypeScript, Node.js, Express.js, Supabase, PostgreSQL, SQL, Vite, Framer Motion, REST APIs, Next.js, Tailwind CSS, Git, Java, C++, Python]]"],
  [/project|built|portfolio|work/i, "🚀 **Featured projects**\n- **She Moda** — full-stack fashion store [Open](https://she-moda-a7qc.onrender.com)\n- **EduHub** — Next.js teacher workspace [Open](https://nextjs-vert-iota.vercel.app/)\n- **English Hub** — private e-learning platform (promo video on the site)\n[[skills: React, Next.js, Supabase]]"],
  [/ambassador|leader|role|club|nawras|flasha|eng4you|achiev/i, "🏆 **Roles & achievements**\n- 👩‍💼 Event Team Leader — NawrasEDU\n- 🌟 Ambassador — ENG4YOU & Flasha\n- 🎯 PR & Events — CSE Club, PTUK\n- 💻 280h Front-End training — BinX Tech"],
  [/educat|universit|study|ptuk|degree/i, "🎓 **Computer Systems Engineering** at Palestine Technical University – Kadoorie (PTUK), 3rd year."],
  [/cv|resume/i, "📄 Her **ATS-friendly CV** is one click away — use the **CV** button at the top of the page!"],
  [/where|location|from|live/i, "📍 Munia is based in **Tulkarm, Palestine** 🇵🇸"],
  [/who|about|introduce|tell me|munia/i, "🌸 **Munia Elayyan** — Full-Stack Developer & Computer Systems Engineer\n- 🎓 3rd-year student at **PTUK**, Palestine\n- 💻 Builds products from UI to database\n- 🚀 Open to internships & junior roles\n[[skills: React, Node.js, Supabase, PostgreSQL]]"]
];

/* Arabic fallback (Modern Standard Arabic; technology & project names stay in English) */
const faqAr = [
  [/تواصل|اتصل|توظيف|راسل|حسابات|سوشيال|روابط|رابط|تابع|عمل معها|فرصة/, "📬 **طرق التواصل مع منية**\n[[contact]]"],
  [/مهار|تقني|لغات|لغة|أدوات|تعرف|تتقن|ستاك/, "💻 **مهارات منية التقنية**\n[[skills: React, JavaScript, TypeScript, Node.js, Express.js, Supabase, PostgreSQL, SQL, Vite, Framer Motion, REST APIs, Next.js, Tailwind CSS, Git, Java, C++, Python]]"],
  [/مشروع|مشاريع|أعمال|اعمال|بنت|طورت/, "🚀 **أبرز المشاريع**\n- **She Moda** — متجر أزياء متكامل [Open](https://she-moda-a7qc.onrender.com)\n- **EduHub** — منصة للمعلمين بـ Next.js [Open](https://nextjs-vert-iota.vercel.app/)\n- **English Hub** — منصة تعليمية خاصة (يوجد فيديو تعريفي في الموقع)\n[[skills: React, Next.js, Supabase]]"],
  [/شهاد|دور|تدريب|ساعات/, "🎓 **أكثر من 50 شهادة**، وأبرزها:\n- 🌐 **Front-End:** BinX Tech وDevCity وUdacity × Google\n- 🤖 **الذكاء الاصطناعي والبيانات:** Dubai Future Foundation وKernel وHP LIFE\n- ☁️ **Cloud وBack-End:** Flasha Academy\n- 🔐 **الأمن السيبراني:** ENG4YOU وFlasha\n- 🧠 **أساسيات البرمجة:** Java & OOP وData Structures وPython"],
  [/منصب|مناصب|إنجاز|انجاز|سفير|قائد|نادي|قيادة|دور/, "🏆 **المناصب والإنجازات**\n- 👩‍💼 Event Team Leader في NawrasEDU\n- 🌟 سفيرة لدى ENG4YOU وFlasha\n- 🎯 عضوة لجنة العلاقات العامة وإدارة الفعاليات في CSE Club\n- 💻 280 ساعة تدريب Front-End في BinX Tech"],
  [/جامعة|دراس|تخصص|تعليم/, "🎓 تدرس منية **Computer Systems Engineering** في Palestine Technical University – Kadoorie (PTUK)، وهي في السنة الثالثة."],
  [/سيرة|cv/i, "📄 السيرة الذاتية متاحة للتحميل من زر **CV** أعلى الصفحة."],
  [/من هي|منية|عن |تعريف|نبذة/, "🌸 **منية عليان** — Full-Stack Developer وطالبة Computer Systems Engineering في PTUK بفلسطين.\n[[skills: React, Node.js, Supabase, PostgreSQL]]"],
  [/أين|اين|تسكن|مكان|من اين/, "📍 تقيم منية في **Tulkarm**، فلسطين 🇵🇸"]
];
