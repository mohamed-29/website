// Bilingual content (English primary, Arabic mirror). One source of truth.
// Visual mapping (icons, colors, media) lives in components, keyed by id.

export const WHATSAPP = "201010543623";
export const WHATSAPP_MSG_EN = "Hi Mohamed! I'd like to know more about the coding & AI courses for my child.";
export const WHATSAPP_MSG_AR = "أهلاً مهندس محمد! حابب أعرف تفاصيل أكتر عن كورسات البرمجة والذكاء الاصطناعي لابني.";
export const EMAIL = "mohamedhassam2908@gmail.com";
export const GITHUB = "https://github.com/mohamed-29";
export const LINKEDIN = "https://www.linkedin.com/in/mohamed-hassan-818aa21ba";

export const en = {
  dir: "ltr",
  langName: "العربية",
  langShort: "ع",
  brand: "Mohamed Hassan",
  brandSub: "Code & AI for the next generation",

  nav: {
    tracks: "Tracks",
    method: "Method",
    curriculum: "Curriculum",
    projects: "Real Projects",
    instructor: "Instructor",
    faq: "FAQ",
    book: "Book a spot",
  },

  hero: {
    kicker: "// live online · ages 12–18 · project-based",
    titleA: "Your child won't just ",
    titleHi: "use",
    titleB: " technology.",
    titleC: "They'll ",
    titleHi2: "build",
    titleD: " it.",
    subtitle:
      "Live, interactive courses where kids learn to create real AI, websites, and robots — guided by a working AI engineer who ships these systems in production.",
    ctaPrimary: "Book a free intro call",
    ctaSecondary: "Explore the tracks",
    chips: ["Live, not recorded", "Build from week 1", "AI-assisted, the right way", "Certificate + final project"],
    terminalTitle: "build-lab",
    terminalTabs: ["ai.py", "app.py", "robot.py"],
  },

  marquee: ["Python", "Computer Vision", "Flask APIs", "Databases", "ESP32 Robotics", "Prompt Engineering", "Real Deployment", "Chatbots", "MicroPython", "Gemini Pro", "Problem Solving"],

  stats: [
    { value: "3", label: "Specialized tracks" },
    { value: "12", label: "Weeks per track" },
    { value: "100%", label: "Live & interactive" },
    { value: "1", label: "Real project you'll own" },
  ],

  philosophy: {
    kicker: "// the philosophy",
    title: "Learn the fundamentals by hand. Scale with AI.",
    body:
      "In a world where AI touches everything, we don't teach kids to lean on it blindly. They master the core themselves first — then use AI like a professional to build bigger and faster. They understand what they make, and AI multiplies their ability instead of replacing their thinking.",
    points: [
      { t: "Hands-on first", d: "Every concept is written by the student before AI ever helps. Real understanding, not copy-paste." },
      { t: "AI as a partner", d: "Then they use Gemini to explain, extend, and accelerate — guided by a clear prompting framework." },
      { t: "Two in-demand skills", d: "They leave knowing how to code and how to work alongside AI — exactly what the job market rewards." },
    ],
  },

  foundation: {
    kicker: "// weeks 1–3 · shared start",
    title: "Everyone starts on the same strong base",
    subtitle:
      "No prior experience needed. The first three weeks are shared across all tracks — then your child chooses where to go deeper.",
    weeks: [
      { w: "01", t: "Python foundations", d: "Variables and conditionals — and how to think like a programmer, step by step." },
      { w: "02", t: "Loops & functions", d: "Repeat work, organize code, and solve real problems with reusable building blocks." },
      { w: "03", t: "AI, used correctly", d: "The PARTS prompting framework and the golden rule: learn it by hand, then expand with AI." },
    ],
    note: "By the end of week 3, your child understands every path well enough to choose with confidence.",
    choose: "Then — choose your track",
  },

  tracks: {
    kicker: "// the three tracks",
    title: "Pick the path that lights them up",
    subtitle: "Each track is 12 weeks, 3 hours a week, fully live, and ends with a project they're proud of.",
    weeksLabel: "12 weeks · live",
    builptLabel: "They'll build",
    toolsLabel: "Tools",
    cta: "See the 12-week plan",
    items: [
      {
        id: "ai",
        name: "Artificial Intelligence",
        tagline: "Teach a machine to see, understand, and predict",
        desc: "Kids train computers to recognize images, understand language, and predict from data — building three kinds of AI with their own hands.",
        builds: ["Image classifier", "Chatbot & text analyzer", "Data predictor"],
        tools: ["Python", "Teachable Machine", "Gemini Pro"],
        outcome: "A real AI project, chosen and built by your child.",
        forKids: "For the kid who wonders how YouTube & Netflix 'know' what to suggest.",
      },
      {
        id: "web",
        name: "Full-Stack Web",
        tagline: "Build real websites from the inside out",
        desc: "Not just the looks. Kids build the backend in Python, design a real database and API, then deploy to a real Ubuntu server on their own domain.",
        builds: ["Python backend & API", "Real database (CRUD)", "Live site on a real server"],
        tools: ["Flask", "SQLite / PostgreSQL", "Ubuntu + Nginx"],
        outcome: "A live web app on their own domain, shareable with anyone.",
        forKids: "For the kid who wants to build things people actually use.",
      },
      {
        id: "robot",
        name: "Robotics",
        tagline: "Program the physical world",
        desc: "Lights, sensors, motors, and a robot controlled from a phone. Starts free in a browser simulator, then moves to a real, affordable kit.",
        builds: ["Obstacle-avoiding robot", "Phone-controlled motors", "Sensor alarm systems"],
        tools: ["ESP32", "MicroPython", "Wokwi simulator"],
        outcome: "A real robot they built, programmed, and can drive.",
        forKids: "For the kid who loves making things that move and react.",
      },
    ],
  },

  method: {
    kicker: "// how it works",
    title: "Built like real engineering, sized for kids",
    items: [
      { t: "Live & interactive", d: "Real-time sessions with a real engineer — never pre-recorded videos. Questions answered on the spot." },
      { t: "Project from day one", d: "Kids build something real from the first week. Learning happens through building, not lecturing." },
      { t: "AI as an assistant", d: "A structured way to use Gemini to explain errors and extend projects — with a safety rule: understand before you trust." },
      { t: "Free, browser-based tools", d: "Everything runs in the browser. All you need is a laptop and internet — no expensive setup." },
    ],
  },

  curriculum: {
    kicker: "// the full plan",
    title: "Twelve weeks, mapped out",
    subtitle: "Transparent and detailed — see exactly what your child builds, week by week.",
    weekLabel: "Week",
    projectLabel: "Project",
    note: "Weeks 1–3 are the shared foundation. Robotics weeks 1–6 run in a free simulator before any kit is needed.",
    tabs: { ai: "AI", web: "Full-Stack Web", robot: "Robotics" },
    weeks: {
      ai: [
        { w: 1, t: "Foundations: variables & logic", p: "A program that asks your name and replies; a guessing game" },
        { w: 2, t: "Foundations: loops, functions, libraries", p: "Patterns, a counter, and a function that returns a result" },
        { w: 3, t: "Vision (no-code): train a model", p: "An image detector built with Teachable Machine" },
        { w: 4, t: "Vision: accuracy & data", p: "Improve the detector — discover why more examples help" },
        { w: 5, t: "Vision (code): first vision library", p: "Run a real image classifier in Python on your own photos" },
        { w: 6, t: "Vision: full project", p: "An app that recognizes categories your child picks" },
        { w: 7, t: "Language (no-code): how machines read", p: "A simple chatbot on Machine Learning for Kids" },
        { w: 8, t: "Language (code): text analysis", p: "A sentiment analyzer — is this sentence positive or negative?" },
        { w: 9, t: "Data: how machines predict", p: "A program that predicts an outcome from past data" },
        { w: 10, t: "Data: visualize results", p: "A chart of the data + reading what the model learned" },
        { w: 11, t: "Capstone: plan & build", p: "Your child picks a project and builds it with a clear AI brief" },
        { w: 12, t: "Demo day", p: "Present the project + completion certificate" },
      ],
      web: [
        { w: 1, t: "Python basics for the web", p: "First Python code: variables and functions" },
        { w: 2, t: "What is a backend? First Flask page", p: "Run a Flask server and show a message in the browser" },
        { w: 3, t: "Routes & requests", p: "Build multiple pages and navigate between them" },
        { w: 4, t: "What is an API? Build your first", p: "A simple API that returns data — written by the student" },
        { w: 5, t: "Databases: why & when (SQLite)", p: "Create your first database and store data in it" },
        { w: 6, t: "Connect API to database (CRUD)", p: "An API that adds, lists, and deletes records" },
        { w: 7, t: "Frontend, built by AI", p: "Generate a full UI with Gemini and wire it to the backend" },
        { w: 8, t: "Validation & basic security", p: "Protect data and handle user input safely" },
        { w: 9, t: "Full project: plan & build", p: "Start an integrated app — a to-do app or a blog" },
        { w: 10, t: "Into the world of servers: Ubuntu", p: "A free Ubuntu server on Oracle Cloud, accessed via SSH" },
        { w: 11, t: "Deploy: upload + Nginx + domain", p: "Ship the project live; AI writes the Nginx config; link a domain" },
        { w: 12, t: "Demo day", p: "Present a live site on your own server + certificate" },
      ],
      robot: [
        { w: 1, t: "What is a robot? First code on Wokwi", p: "Blink an LED in the simulator" },
        { w: 2, t: "Python for control: loops & timing", p: "A traffic-light pattern of blinking lights" },
        { w: 3, t: "Digital & analog outputs (PWM)", p: "Fade an LED's brightness up and down" },
        { w: 4, t: "Inputs: buttons & control", p: "A button that controls the lights and reacts" },
        { w: 5, t: "Sensors: reading the real world", p: "A distance sensor that detects an obstacle" },
        { w: 6, t: "Motors: moving things", p: "Run a motor and control its direction and speed" },
        { w: 7, t: "Move to the real kit + MicroPython", p: "Set up a real ESP32 and light its first LED" },
        { w: 8, t: "Rebuild projects on real hardware", p: "Wire a real sensor and motor and run them" },
        { w: 9, t: "WiFi & phone control", p: "Drive a motor or light from a page on your phone" },
        { w: 10, t: "Integrated robot: plan & build", p: "An obstacle-avoiding or remote-controlled robot" },
        { w: 11, t: "Expand the project + a look at C++", p: "Add features with Gemini and peek at C++" },
        { w: 12, t: "Demo day", p: "Present a working robot + certificate" },
      ],
    },
  },

  projects: {
    kicker: "// not theory — real builds",
    title: "Real robots. Real code. Real proof.",
    subtitle:
      "This is the exact kind of project students finish with — a 4-wheel robot that senses obstacles and is driven live from a phone over Bluetooth.",
    demoTitle: "Phone-controlled robot",
    demoText: "Built from an ESP32-class board, motors, and an ultrasonic sensor — then driven in real time from a custom phone app.",
    watch: "Watch it drive",
    filters: { all: "All", robotics: "Robotics", coding: "Coding", electronics: "Electronics" },
    captions: {
      "robot-demo": "Driven live from a phone app",
      "robot-mission": "Mission complete — the finished robot",
      "robot-finished-top": "The finished build — sensor, motors, chassis",
      "robot-build-team": "Hands-on assembly, step by step",
      "robot-electronics": "Wiring the brain: board, driver & sensor",
      "robot-drive": "On the move — obstacle-aware driving",
      "robot-build-chassis": "From parts to a working machine",
      "code-class": "Live in class — writing real Arduino code",
      "code-app": "Building the phone controller in App Inventor",
      "code-app2": "Bluetooth blocks — connecting app to robot",
      "code-ide": "Real code, written by the students",
      "hw-breadboard": "Wiring an ultrasonic sensor on a breadboard",
      "hw-led": "First circuit — lighting up an LED",
      "hw-sim": "Prototyping safely in a free simulator",
    },
    tags: ["Ultrasonic sensor", "Motor driver", "Bluetooth control", "Python logic"],
  },

  instructor: {
    kicker: "// who's teaching",
    title: "Taught by someone who ships AI for a living",
    name: "Mohamed Hassan",
    role: "AI & Software Engineer — iVend (Mobica Group)",
    bio: "Your child learns from a working engineer who builds production AI systems every day: computer vision, LLM agents, and the platform behind a fleet of 100+ smart IoT machines. Not a reseller of someone else's course — the real thing, made simple for kids.",
    highlights: [
      { v: "100+", l: "IoT machines on a platform he built solo" },
      { v: "100k+", l: "Live orders processed in production" },
      { v: "BSc", l: "Artificial Intelligence, Banha University" },
    ],
    creds: [
      "Production computer vision (YOLO pose detection)",
      "LLM agents & RAG systems, shipped live",
      "Satellite image classification — Egyptian Space Agency",
      "Full-stack: Python, Flask, Django, PostgreSQL",
    ],
  },

  features: {
    kicker: "// why parents choose this",
    title: "An education that actually prepares them",
    items: [
      { t: "Create, don't consume", d: "Kids learn to make the technology shaping their world — not just scroll through it." },
      { t: "Small, live cohorts", d: "Interactive sessions where every child is seen, not lost in a recording." },
      { t: "Real, portfolio-worthy work", d: "They finish with a project and a certificate they can genuinely show off." },
      { t: "AI-native from day one", d: "The skill the whole market is hiring for — taught responsibly and hands-on." },
      { t: "Almost zero cost to start", d: "Free, browser-based tools. Only a laptop and internet to begin." },
      { t: "Bilingual & flexible", d: "Taught in clear, kid-friendly language — in Arabic or English." },
    ],
  },

  faq: {
    kicker: "// questions",
    title: "Everything parents ask",
    items: [
      { q: "How old should my child be?", a: "The courses are designed for ages 12 to 18, for complete beginners. No prior coding experience is required." },
      { q: "Are the classes live or recorded?", a: "Fully live and interactive — real sessions with the instructor, where your child asks questions and gets help in real time. Never pre-recorded videos." },
      { q: "What does my child need?", a: "Just a laptop and an internet connection. All the learning tools are free and run in the browser. For robotics, an affordable kit is only needed in the second half — after your child is hooked." },
      { q: "How much time per week?", a: "Each track is 12 weeks at 3 hours per week, including the 3-week shared foundation." },
      { q: "Does my child need to pick one track?", a: "They choose after the shared 3-week start. Many students take more than one — the fields complement each other, and AI connects them all." },
      { q: "What about cost beyond the course?", a: "Learning tools are completely free. The only optional cost is a domain for the web track's final project — under a dollar for the first year." },
      { q: "Will it just be 'using AI'?", a: "No. The golden rule is that kids master the fundamentals by hand first, then use AI to go further. They understand everything they build." },
      { q: "Is there a certificate?", a: "Yes — every track ends with a final project and a certificate of completion your child earns." },
    ],
  },

  cta: {
    kicker: "// seats are limited",
    title: "Start your child's journey today",
    subtitle: "Seats are limited and new cohorts start soon. Send a message and let's find the right track together.",
    primary: "Message on WhatsApp",
    secondary: "Send an email",
    urgency: "Limited seats · new cohort starting soon",
  },

  footer: {
    tagline: "Live online courses teaching kids 12–18 to build real AI, websites, and robots.",
    explore: "Explore",
    contact: "Contact",
    rights: "All rights reserved.",
    built: "Designed & built with care.",
  },
};

export type Content = typeof en;

export const ar: Content = {
  dir: "rtl",
  langName: "English",
  langShort: "EN",
  brand: "محمد حسن",
  brandSub: "البرمجة والذكاء الاصطناعي لجيل المستقبل",

  nav: {
    tracks: "المسارات",
    method: "طريقتنا",
    curriculum: "المنهج",
    projects: "مشاريع حقيقية",
    instructor: "المدرّس",
    faq: "أسئلة شائعة",
    book: "احجز مكان",
  },

  hero: {
    kicker: "// أونلاين مباشر · من ١٢ لـ ١٨ سنة · تعلّم بالمشاريع",
    titleA: "ابنك مش هيستخدم ",
    titleHi: "التكنولوجيا",
    titleB: " بس.",
    titleC: "هو هيتعلّم ",
    titleHi2: "يصنعها",
    titleD: ".",
    subtitle:
      "كورسات لايف تفاعلية، الأطفال بيتعلّموا فيها يبنوا ذكاء اصطناعي ومواقع وروبوتات حقيقية — بإشراف مهندس ذكاء اصطناعي بيبني الأنظمة دي فعلاً في شركات.",
    ctaPrimary: "احجز مكالمة تعريفية مجانية",
    ctaSecondary: "اكتشف المسارات",
    chips: ["لايف، مش مسجّل", "بناء من أول أسبوع", "ذكاء اصطناعي بالطريقة الصح", "شهادة + مشروع نهائي"],
    terminalTitle: "build-lab",
    terminalTabs: ["ai.py", "app.py", "robot.py"],
  },

  marquee: ["Python", "رؤية الحاسوب", "Flask APIs", "قواعد بيانات", "روبوتات ESP32", "هندسة الأوامر", "نشر حقيقي", "شات بوت", "MicroPython", "Gemini Pro", "حل المشكلات"],

  stats: [
    { value: "٣", label: "مسارات متخصّصة" },
    { value: "١٢", label: "أسبوع لكل مسار" },
    { value: "١٠٠٪", label: "لايف وتفاعلي" },
    { value: "١", label: "مشروع حقيقي ملكك" },
  ],

  philosophy: {
    kicker: "// الفلسفة",
    title: "اتعلّم الأساس بإيدك. واتوسّع بالذكاء الاصطناعي.",
    body:
      "في زمن الذكاء الاصطناعي بقى في كل حاجة، احنا مش بنخلّي الطفل يعتمد عليه بشكل أعمى. بيتقن الأساس بنفسه الأول — وبعدها يستخدم الـ AI زي المحترفين عشان يبني أكبر وأسرع. كده هو فاهم اللي بيعمله، والذكاء الاصطناعي بيضاعف قدرته بدل ما يحل محل عقله.",
    points: [
      { t: "الأساس بإيد الطفل", d: "كل مفهوم بيكتبه الطفل بنفسه قبل ما الـ AI يتدخّل. فهم حقيقي، مش نسخ ولصق." },
      { t: "الذكاء الاصطناعي كشريك", d: "وبعدها يستخدم Gemini يشرح ويوسّع ويسرّع — بإطار واضح للأوامر." },
      { t: "مهارتين مطلوبتين", d: "بيطلع عارف يبرمج، وعارف يشتغل مع الذكاء الاصطناعي — بالظبط اللي السوق بيدوّر عليه." },
    ],
  },

  foundation: {
    kicker: "// أسبوع ١–٣ · بداية مشتركة",
    title: "الكل بيبدأ على نفس الأساس القوي",
    subtitle:
      "من غير أي خبرة سابقة. أول ٣ أسابيع مشتركة بين كل المسارات — وبعدها ابنك يختار يتعمّق فين.",
    weeks: [
      { w: "٠١", t: "أساسيات Python", d: "المتغيّرات والشروط — وإزاي يفكّر كمبرمج خطوة بخطوة." },
      { w: "٠٢", t: "التكرار والدوال", d: "تكرار المهام، تنظيم الكود، وحل المشكلات بأجزاء قابلة لإعادة الاستخدام." },
      { w: "٠٣", t: "الذكاء الاصطناعي صح", d: "إطار PARTS للأوامر، والقاعدة الذهبية: اتعلّمه بإيدك، وبعدها وسّع بالـ AI." },
    ],
    note: "بنهاية الأسبوع التالت، ابنك يكون فاهم كل مسار كفاية إنه يختار بثقة.",
    choose: "وبعدها — اختر مسارك",
  },

  tracks: {
    kicker: "// المسارات الثلاثة",
    title: "اختر المسار اللي يشعله حماس",
    subtitle: "كل مسار ١٢ أسبوع، ٣ ساعات أسبوعياً، لايف بالكامل، وبينتهي بمشروع يفتخر بيه.",
    weeksLabel: "١٢ أسبوع · لايف",
    builptLabel: "هيبني",
    toolsLabel: "الأدوات",
    cta: "شوف خطة الـ ١٢ أسبوع",
    items: [
      {
        id: "ai",
        name: "الذكاء الاصطناعي",
        tagline: "علّم الآلة تشوف وتفهم وتتنبّأ",
        desc: "الطفل بيدرّب الكمبيوتر يتعرّف على الصور، يفهم الكلام، ويتوقّع من البيانات — بيبني ٣ أنواع من الذكاء الاصطناعي بإيده.",
        builds: ["مصنّف صور", "شات بوت ومحلّل نصوص", "متنبّئ بيانات"],
        tools: ["Python", "Teachable Machine", "Gemini Pro"],
        outcome: "مشروع AI حقيقي، اختاره وبناه ابنك بنفسه.",
        forKids: "للطفل اللي بيتساءل إزاي يوتيوب ونتفليكس بيعرفوا يقترحوا له.",
      },
      {
        id: "web",
        name: "الويب Full-Stack",
        tagline: "ابنِ مواقع حقيقية من جوّه",
        desc: "مش الشكل بس. الطفل بيبني الـ Backend بـ Python، يعمل قاعدة بيانات و API حقيقيين، وينشر على سيرفر Ubuntu حقيقي بدومين خاص بيه.",
        builds: ["Backend و API بـ Python", "قاعدة بيانات حقيقية (CRUD)", "موقع حي على سيرفر حقيقي"],
        tools: ["Flask", "SQLite / PostgreSQL", "Ubuntu + Nginx"],
        outcome: "تطبيق ويب حي على دومينه الخاص، يشاركه مع أي حد.",
        forKids: "للطفل اللي عايز يبني حاجات الناس تستخدمها فعلاً.",
      },
      {
        id: "robot",
        name: "الروبوتات",
        tagline: "برمج العالم الحقيقي",
        desc: "لمبات وحساسات وموتورات وروبوت يتحكّم فيه من الموبايل. بيبدأ مجاناً بمحاكاة على المتصفح، وبعدها كيت حقيقي رخيص.",
        builds: ["روبوت يتجنّب الحواجز", "موتورات بتحكّم من الموبايل", "أنظمة إنذار بالحساسات"],
        tools: ["ESP32", "MicroPython", "محاكي Wokwi"],
        outcome: "روبوت حقيقي بناه وبرمجه ويتحكّم فيه.",
        forKids: "للطفل اللي بيحب يصنع حاجات بتتحرك وبتتفاعل.",
      },
    ],
  },

  method: {
    kicker: "// إزاي بيشتغل",
    title: "هندسة حقيقية، بمقاس الأطفال",
    items: [
      { t: "لايف وتفاعلي", d: "حصص مباشرة مع مهندس حقيقي — مش فيديوهات مسجّلة. الأسئلة بتتجاوب في الحال." },
      { t: "مشروع من أول يوم", d: "الطفل بيبني حاجة حقيقية من أول أسبوع. التعلّم بالبناء، مش بالمحاضرات." },
      { t: "الـ AI كمساعد", d: "طريقة منظّمة لاستخدام Gemini يشرح الأخطاء ويوسّع المشاريع — مع قاعدة أمان: افهم قبل ما تثق." },
      { t: "أدوات مجانية على المتصفح", d: "كل حاجة بتشتغل في المتصفح. كل اللي محتاجه لابتوب ونت — من غير تجهيزات غالية." },
    ],
  },

  curriculum: {
    kicker: "// الخطة الكاملة",
    title: "اتناشر أسبوع، مرسومين بالتفصيل",
    subtitle: "شفّاف ومفصّل — شوف بالظبط ابنك بيبني إيه، أسبوع بأسبوع.",
    weekLabel: "أسبوع",
    projectLabel: "المشروع",
    note: "أسابيع ١–٣ هي الأساس المشترك. في الروبوتات، أسابيع ١–٦ على محاكي مجاني قبل أي كيت.",
    tabs: { ai: "ذكاء اصطناعي", web: "ويب Full-Stack", robot: "روبوتات" },
    weeks: {
      ai: [
        { w: 1, t: "الأساسيات: المتغيّرات والمنطق", p: "برنامج يسأل اسمك ويردّ؛ ولعبة تخمين" },
        { w: 2, t: "الأساسيات: التكرار والدوال والمكتبات", p: "أنماط، عدّاد، ودالة بترجّع نتيجة" },
        { w: 3, t: "رؤية (بدون كود): درّب موديل", p: "كاشف صور بـ Teachable Machine" },
        { w: 4, t: "رؤية: الدقّة والبيانات", p: "تطوير الكاشف — ليه الأمثلة الأكتر بتحسّن النتيجة" },
        { w: 5, t: "رؤية (كود): أول مكتبة بصرية", p: "تشغيل مصنّف صور حقيقي بالكود على صورك" },
        { w: 6, t: "رؤية: مشروع متكامل", p: "تطبيق يتعرّف على فئات يختارها الطفل" },
        { w: 7, t: "اللغة (بدون كود): إزاي الآلة تقرأ", p: "شات بوت بسيط على Machine Learning for Kids" },
        { w: 8, t: "اللغة (كود): تحليل النصوص", p: "محلّل مشاعر — الجملة دي إيجابية ولا سلبية؟" },
        { w: 9, t: "البيانات: إزاي الآلة تتنبّأ", p: "برنامج يتوقّع نتيجة من بيانات سابقة" },
        { w: 10, t: "البيانات: عرض النتائج", p: "رسم بياني للبيانات + قراءة اللي الموديل تعلّمه" },
        { w: 11, t: "المشروع الختامي: تخطيط وبناء", p: "الطفل يختار مشروعه ويبنيه ببريف واضح للـ AI" },
        { w: 12, t: "يوم العرض", p: "عرض المشروع + شهادة إتمام" },
      ],
      web: [
        { w: 1, t: "أساسيات Python للويب", p: "أول كود Python: متغيّرات ودوال" },
        { w: 2, t: "إيه هو الـ Backend؟ أول صفحة Flask", p: "تشغيل سيرفر Flask وعرض رسالة في المتصفح" },
        { w: 3, t: "الـ Routes والـ Requests", p: "بناء صفحات متعددة والتنقّل بينها" },
        { w: 4, t: "إيه هو الـ API؟ ابنِ أوّل واحد", p: "API بسيط يرجّع بيانات — يكتبه الطفل بنفسه" },
        { w: 5, t: "قواعد البيانات: ليه ومتى (SQLite)", p: "إنشاء أول قاعدة بيانات وحفظ بيانات فيها" },
        { w: 6, t: "ربط الـ API بقاعدة البيانات (CRUD)", p: "API يضيف ويعرض ويحذف سجلات" },
        { w: 7, t: "الواجهة بالـ AI", p: "توليد واجهة كاملة بـ Gemini وربطها بالـ Backend" },
        { w: 8, t: "التحقق والأمان الأساسي", p: "حماية البيانات والتعامل مع المدخلات بأمان" },
        { w: 9, t: "المشروع الكامل: تخطيط وبناء", p: "بداية تطبيق متكامل — مهام أو مدوّنة" },
        { w: 10, t: "عالم السيرفرات: Ubuntu", p: "سيرفر Ubuntu مجاني على Oracle Cloud والدخول بـ SSH" },
        { w: 11, t: "النشر: رفع + Nginx + دومين", p: "نشر المشروع؛ الـ AI يكتب إعداد Nginx؛ وربط الدومين" },
        { w: 12, t: "يوم العرض", p: "عرض موقع حي على سيرفرك الخاص + شهادة" },
      ],
      robot: [
        { w: 1, t: "إيه هو الروبوت؟ أول كود على Wokwi", p: "تشغيل وإطفاء لمبة في المحاكاة" },
        { w: 2, t: "Python للتحكّم: تكرار وتوقيت", p: "نمط إشارة مرور بلمبات بتنوّر وتطفّي" },
        { w: 3, t: "المخارج الرقمية والتناظرية (PWM)", p: "التحكّم في سطوع لمبة تدريجياً" },
        { w: 4, t: "المدخلات: الأزرار والتحكّم", p: "زرار يتحكّم في اللمبات وبيتفاعل" },
        { w: 5, t: "الحساسات: قراءة العالم الحقيقي", p: "حساس مسافة يكشف القرب من حاجز" },
        { w: 6, t: "الموتورات: تحريك الأشياء", p: "تشغيل موتور والتحكّم في اتجاهه وسرعته" },
        { w: 7, t: "الانتقال للكيت الحقيقي + MicroPython", p: "إعداد ESP32 حقيقي وتشغيل أول لمبة عليه" },
        { w: 8, t: "إعادة البناء على العتاد الحقيقي", p: "توصيل حساس وموتور حقيقي وتشغيلهم" },
        { w: 9, t: "WiFi والتحكّم من الموبايل", p: "تحريك موتور أو لمبة من صفحة على موبايلك" },
        { w: 10, t: "روبوت متكامل: تخطيط وبناء", p: "روبوت يتجنّب الحواجز أو يتحكّم فيه عن بُعد" },
        { w: 11, t: "توسيع المشروع + لمحة عن C++", p: "إضافة مميزات بمساعدة Gemini ولمحة عن C++" },
        { w: 12, t: "يوم العرض", p: "عرض روبوت شغّال + شهادة" },
      ],
    },
  },

  projects: {
    kicker: "// مش نظري — بناء حقيقي",
    title: "روبوتات حقيقية. كود حقيقي. إثبات حقيقي.",
    subtitle:
      "ده بالظبط نوع المشروع اللي الطلاب بيخلّصوا بيه — عربية بأربع عجلات بتحسّ بالحواجز وبتتحكّم لايف من الموبايل عبر البلوتوث.",
    demoTitle: "روبوت بتحكّم من الموبايل",
    demoText: "متبني من بوردة بمستوى ESP32 وموتورات وحساس مسافة — وبيتحكّم فيه لحظياً من تطبيق موبايل.",
    watch: "شوفه بيتحرّك",
    filters: { all: "الكل", robotics: "روبوتات", coding: "برمجة", electronics: "إلكترونيات" },
    captions: {
      "robot-demo": "بيتحكّم فيه لايف من تطبيق موبايل",
      "robot-mission": "المهمة اكتملت — الروبوت النهائي",
      "robot-finished-top": "الشكل النهائي — حساس وموتورات وشاسيه",
      "robot-build-team": "تجميع بالإيد، خطوة بخطوة",
      "robot-electronics": "توصيل العقل: بوردة ودرايفر وحساس",
      "robot-drive": "وهو بيتحرّك — قيادة بتتجنّب الحواجز",
      "robot-build-chassis": "من قطع لآلة شغّالة",
      "code-class": "لايف في الحصة — كتابة كود Arduino حقيقي",
      "code-app": "بناء تطبيق التحكّم على App Inventor",
      "code-app2": "بلوكات بلوتوث — ربط التطبيق بالروبوت",
      "code-ide": "كود حقيقي، كتبه الطلاب بنفسهم",
      "hw-breadboard": "توصيل حساس مسافة على بريد بورد",
      "hw-led": "أول دائرة — تشغيل لمبة LED",
      "hw-sim": "تجربة آمنة على محاكي مجاني",
    },
    tags: ["حساس مسافة", "درايفر موتور", "تحكّم بلوتوث", "منطق Python"],
  },

  instructor: {
    kicker: "// مين بيدرّس",
    title: "بيدرّسه حد بيبني ذكاء اصطناعي كشغلانة",
    name: "محمد حسن",
    role: "مهندس ذكاء اصطناعي وبرمجيات — iVend (مجموعة Mobica)",
    bio: "ابنك بيتعلّم من مهندس بيبني أنظمة ذكاء اصطناعي حقيقية كل يوم: رؤية حاسوب، وكلاء LLM، والمنصة اللي بتشغّل أسطول من ١٠٠+ ماكينة ذكية. مش حد بيبيع كورس حد تاني — ده الأصل، متبسّط للأطفال.",
    highlights: [
      { v: "+١٠٠", l: "ماكينة IoT على منصة بناها لوحده" },
      { v: "+١٠٠ ألف", l: "طلب حقيقي اتعالج في الإنتاج" },
      { v: "بكالوريوس", l: "ذكاء اصطناعي، جامعة بنها" },
    ],
    creds: [
      "رؤية حاسوب في الإنتاج (YOLO لكشف الحركة)",
      "وكلاء LLM وأنظمة RAG، شغّالة فعلاً",
      "تصنيف صور الأقمار الصناعية — وكالة الفضاء المصرية",
      "Full-stack: Python و Flask و Django و PostgreSQL",
    ],
  },

  features: {
    kicker: "// ليه الأهل بيختاروا ده",
    title: "تعليم بيجهّزهم فعلاً",
    items: [
      { t: "يصنع، مش يستهلك", d: "الطفل بيتعلّم يصنع التكنولوجيا اللي بتشكّل عالمه — مش بس يتفرّج عليها." },
      { t: "مجموعات صغيرة لايف", d: "حصص تفاعلية، كل طفل بيتشاف، مش ضايع في تسجيل." },
      { t: "شغل حقيقي يتعرض", d: "بيخلّص بمشروع وشهادة يقدر فعلاً يفتخر بيهم." },
      { t: "AI من أول يوم", d: "المهارة اللي السوق كله بيوظّف عشانها — متعلّمة بمسؤولية وبالإيد." },
      { t: "تكلفة بداية شبه صفر", d: "أدوات مجانية على المتصفح. بس لابتوب ونت للبداية." },
      { t: "عربي وإنجليزي ومرن", d: "بلغة بسيطة وقريبة من الأطفال — بالعربي أو الإنجليزي." },
    ],
  },

  faq: {
    kicker: "// أسئلة",
    title: "كل اللي الأهل بيسألوا عنه",
    items: [
      { q: "ابني لازم يكون عنده كام سنة؟", a: "الكورسات مصمّمة لسن ١٢ لـ ١٨ سنة، للمبتدئين تماماً. مش محتاج أي خبرة برمجة سابقة." },
      { q: "الحصص لايف ولا مسجّلة؟", a: "لايف وتفاعلية بالكامل — حصص حقيقية مع المدرّس، الطفل بيسأل وبياخد مساعدة في الحال. مش فيديوهات مسجّلة." },
      { q: "ابني محتاج إيه؟", a: "بس لابتوب ونت. كل أدوات التعلّم مجانية وعلى المتصفح. في الروبوتات، الكيت الرخيص بيدخل في النصف التاني بس — بعد ما الطفل يتعلّق." },
      { q: "كام ساعة في الأسبوع؟", a: "كل مسار ١٢ أسبوع، ٣ ساعات أسبوعياً، متضمّنة الـ ٣ أسابيع التأسيسية المشتركة." },
      { q: "لازم يختار مسار واحد؟", a: "بيختار بعد الـ ٣ أسابيع المشتركة. كتير بياخدوا أكتر من مسار — المجالات بتكمّل بعضها والـ AI بيربطها كلها." },
      { q: "في تكاليف غير الكورس؟", a: "أدوات التعلّم مجانية بالكامل. التكلفة الاختيارية الوحيدة دومين لمشروع مسار الويب — أقل من دولار للسنة الأولى." },
      { q: "هل هيكون 'استخدام AI' وبس؟", a: "لأ. القاعدة الذهبية إن الطفل يتقن الأساس بإيده الأول، وبعدها يستخدم الـ AI يتوسّع. بيفهم كل حاجة بيبنيها." },
      { q: "في شهادة؟", a: "أيوه — كل مسار بينتهي بمشروع نهائي وشهادة إتمام الطفل بيكسبها." },
    ],
  },

  cta: {
    kicker: "// الأماكن محدودة",
    title: "ابدأ رحلة ابنك دلوقتي",
    subtitle: "الأماكن محدودة والمجموعات الجديدة بتبدأ قريب. ابعت رسالة ونلاقي المسار المناسب مع بعض.",
    primary: "راسلنا على واتساب",
    secondary: "ابعت إيميل",
    urgency: "أماكن محدودة · مجموعة جديدة بتبدأ قريب",
  },

  footer: {
    tagline: "كورسات أونلاين مباشرة بتعلّم الأطفال من ١٢ لـ ١٨ سنة يبنوا ذكاء اصطناعي ومواقع وروبوتات حقيقية.",
    explore: "استكشف",
    contact: "تواصل",
    rights: "كل الحقوق محفوظة.",
    built: "مصمّم ومبني بعناية.",
  },
};
