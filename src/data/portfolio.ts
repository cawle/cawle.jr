import profileImage from "@/assets/profile-image.png";
import aboutPortraitImg from "@/assets/about/about-portrait.jpg";

// About / Education / Experience / Certification images
import hirgalSchool from "@/assets/about/hirgal-school.jpg";
import aiuLanguage from "@/assets/about/aiu-language.jpg";
import hadafRadio from "@/assets/about/hadaf-radio.jpg";
import greenPark from "@/assets/about/green-park.jpg";
import somaliStudents from "@/assets/about/somali-students.jpg";
import treasurerAward from "@/assets/about/treasurer-award.jpg";
import researchSymposium from "@/assets/about/research-symposium.jpg";
import nursingCert from "@/assets/about/nursing-cert.png";
import journalismCert from "@/assets/about/journalism-cert.png";
import wordpressCert from "@/assets/about/wordpress-cert.jpg";
import ieltsCert from "@/assets/about/ielts-cert.png";
import treasurerCert from "@/assets/about/treasurer-cert.png";
import ibmAnalyticsCert from "@/assets/about/ibm-analytics-cert.jpg";
import tableauCert from "@/assets/about/tableau-cert.jpg";
import primarySchool from "@/assets/about/primary-school.jpg";
import aiuLogo from "@/assets/about/aiu-logo.png";
import royalPalace from "@/assets/about/royal-palace.jpg";
import mphLogo from "@/assets/about/mph-bookstores.avif";

// Project images
import carbonFootprintImg from "@/assets/projects/carbon-footprint.jpg";
import brainTumorImg from "@/assets/projects/brain-tumor.png";
import oceangateImg from "@/assets/projects/oceangate.png";
import jusmovImg from "@/assets/projects/jusmov.png";
import nlpTextImg from "@/assets/projects/nlp-text.jpg";
import digitalMarketingImg from "@/assets/projects/digital-marketing.jpg";
import dataMiningImg from "@/assets/projects/data-mining.avif";
import bartawaayahaImg from "@/assets/projects/bartawaayaha.jpg";

export const profile = {
  brand: "Cawle.jr",
  name: "Abdullahi Mohamed Ali",
  shortName: "Abdullahi M. Ali",
  role: "AI & Software Engineering Enthusiast",
  subtitle: "",
  institution: "Albukhary International University (AIU)",
  locationShort: "Kuala Lumpur, Malaysia",
  addressFull: "Kuala Lumpur, Malaysia",
  email: "abdullahimohamedali.work@gmail.com",
  phoneDisplay: "+60 11-7011 3094",
  phoneHref: "tel:+601170113094",
  whatsappHref: "https://wa.me/601170113094",
  cvUrl: "/cv.pdf",
  heroPortrait: profileImage,
  aboutPortrait: aboutPortraitImg,
  intro:
    "Bachelor in Computer Science (Honours) graduate specializing in Data Science. I build practical web applications, machine learning workflows, and data-driven software systems.",
  bioParagraphs: [
    "I'm Abdullahi Mohamed Ali, a Bachelor in Computer Science (Honours) graduate specializing in Data Science. My work sits where software engineering meets applied data science — building dependable applications backed by thoughtful analysis.",
    "Across university coursework, research, and personal projects, I have worked with machine learning, deep learning, and data mining techniques including classification, clustering, recommendation systems, natural language processing, and anomaly detection, alongside exploratory data analysis and data visualization.",
    "On the engineering side, I enjoy designing and building clean web and mobile interfaces with React, TypeScript, Angular, PHP, SQL, and Android (Java) — turning datasets, research ideas, and practical problems into usable software.",
  ],
};

export interface SocialLinkItem {
  id: "github" | "linkedin" | "email" | "whatsapp" | "phone";
  label: string;
  href: string;
  display?: string;
}

export const topSocialLinks: SocialLinkItem[] = [
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/cawle",
    display: "github.com/cawle",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abdullahi-mohamed-ali-451562176/",
    display: "linkedin.com/in/abdullahi-mohamed-ali",
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:abdullahimohamedali.work@gmail.com",
    display: "abdullahimohamedali.work@gmail.com",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/601170113094",
    display: "+60 11-7011 3094",
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export type NavSectionId = (typeof navItems)[number]["id"];

export interface ExperienceItem {
  year: string;
  duration: string;
  title: string;
  company: string;
  description: string;
  responsibilities?: { title: string; detail: string }[];
  link?: string;
  image: string;
  imageFit?: "cover" | "contain";
}

export const experiences: ExperienceItem[] = [
  {
    year: "Apr 2026 – Sep 2026",
    duration: "6 months",
    title: "E-Commerce Intern",
    company: "MPH Bookstores Sdn Bhd — E-Business Department",
    description:
      "Completed a six-month internship with the E-Business Department at MPH Bookstores Sdn Bhd, supporting online retail operations, catalog accuracy, and day-to-day fulfilment workflows across both digital platforms and physical store operations.",
    responsibilities: [
      {
        title: "Product Listing Management",
        detail:
          "Managed online product listings across e-commerce platforms, updating descriptions, images, prices, and product information to keep listings accurate and up to date.",
      },
      {
        title: "Order Processing & Operations",
        detail:
          "Monitored online orders and supported order processing, packaging, fulfilment, and daily physical store operations.",
      },
      {
        title: "Product Data Verification",
        detail:
          "Checked product details and maintained accurate, consistent product data across online sales channels.",
      },
      {
        title: "AI Automation & Workflow Improvement",
        detail:
          "Used Anthropic Claude and Claude Cowork AI agents to automate repetitive tasks and improve day-to-day e-commerce workflows.",
      },
    ],
    link: "https://mphonline.com/",
    image: mphLogo,
    imageFit: "contain",
  },
  {
    year: "2024–2025",
    duration: "12 months",
    title: "Treasurer",
    company: "Somali Students Community, Albukhary International University",
    description:
      "Managed financial records, budgeting, and reporting while ensuring transparency and effective financial planning for student activities.",
    link: "https://www.instagram.com/aiu.somali.students/",
    image: somaliStudents,
  },
  {
    year: "2022",
    duration: "3 months",
    title: "Cashier",
    company: "Royal Palace Hotel, Galdogob",
    description:
      "Managed customer payments, prepared daily transaction reports, and supported front-desk operations in a hotel environment.",
    link: "https://www.google.com/travel/search?q=Royal%20Palace%20Hotel%2C%20Galdogob&g2lb=4965990%2C72317059%2C72414906%2C72471280%2C72485658%2C72560029%2C72573224%2C72647020%2C72686036%2C72803964%2C72882230%2C72958624%2C73059275%2C73064764%2C73107089%2C73169520%2C73192290&hl=en-MY&gl=my&cs=1&ssta=1&ts=CAEaKwopEicyJTB4M2Q3OWJkMDQ3MDZmMDk3OToweGVmOGY0ZDcxY2UxODJjZmQ&qs=CAEyFENnc0lfZG5nOEp5dTA4ZnZBUkFCOAI&ap=ugEHcmV2aWV3cw&ictx=111&ved=0CAAQ5JsGahcKEwiwz5LIqseRAxUAAAAAHQAAAAAQBQ",
    image: royalPalace,
  },
  {
    year: "2020",
    duration: "2 months",
    title: "Cashier Supervisor",
    company: "Galdogob Green Park",
    description:
      "Supervised cashier operations, monitored staff performance, ensured accurate cash handling, and maintained customer service standards.",
    link: "https://www.facebook.com/people/Galdogob-Green-Park/100063861887604/",
    image: greenPark,
  },
  {
    year: "2019",
    duration: "3 months",
    title: "Technical Support",
    company: "Hadaf Radio Galdogob",
    description:
      "Provided technical support for broadcasting operations, including equipment setup, troubleshooting, and ensuring smooth audio-visual transmission.",
    link: "https://www.facebook.com/people/Hadaf-Tv-Radio/100085879735515/",
    image: hadafRadio,
  },
];

export type ProjectCategory = "All" | "Web" | "AI" | "Data" | "Mobile";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  tags: string[];
  image: string;
  github?: string | null;
  demo?: string | null;
  featured: boolean;
  highlightNote?: string;
  projectType?: string;
  role?: string;
  status?: string;
  details?: string[];
}

export const projectCategories: ProjectCategory[] = ["All", "Web", "AI", "Data", "Mobile"];

export const projects: ProjectItem[] = [
  {
    id: "bartawaayaha",
    title: "BartaWaayaha – Digital Knowledge & Magazine Platform",
    description:
      "Designed, developed, and deployed BartaWaayaha, a digital knowledge and magazine platform dedicated to sharing educational resources, research, informative articles, and practical knowledge for the Somali community. The platform covers eight key areas: education and science, Islamic studies, livestock, agriculture, health and nutrition, business, child development, and Somali history and heritage.",
    category: "Web",
    tags: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Cloudflare Workers",
      "Cloudflare D1",
      "Cloudflare R2",
      "Git",
      "GitHub",
    ],
    image: bartawaayahaImg,
    github: null,
    demo: "https://bartawaayaha.online/",
    featured: true,
    highlightNote: "Full-Stack Web Development",
    projectType: "Full-Stack Web Development",
    role: "Founder & Full-Stack Developer",
    status: "Live and deployed",
    details: [
      "Designed and developed a modern, responsive user interface for desktop and mobile devices.",
      "Built an article publishing platform with category-based content organization.",
      "Implemented an administrative dashboard for managing and publishing articles.",
      "Integrated database and media storage for content and image management.",
      "Developed dedicated About, Contact, Categories, and Privacy Policy pages.",
      "Deployed the platform using Cloudflare infrastructure and connected its custom domain.",
      "Focused on accessibility, usability, performance, and content organization.",
    ],
  },
  {
    id: "ncbbs",
    title: "Nationwide Centralised Blood Bank System",
    description:
      "A large-scale FYP addressing critical challenges in blood donation and distribution. Fully connected centralized system integrating donors, hospitals, and blood banks with real-time tracking of blood inventory. Designed to reduce delays in emergency blood requests. Assigned by Associate Professor Dr. Basheer Riskhan (Dean, SCI) for implementation in Sri Lanka. Developed in collaboration with Abdullahi Mohamed Ali, Ibrahim Osman Sheikh Hussein, and Abdirrahman Ibrahim Osman.",
    category: "Web",
    tags: ["React", "PHP", "SQL"],
    image: "https://i.postimg.cc/GhQ3HxKv/Screenshot-2026-04-19-161847.png",
    github: "https://github.com/cawle/FYP_Brothers-NCBBS-.git",
    demo: null,
    featured: true,
    highlightNote: "Final Year Project",
  },
  {
    id: "brain-tumor",
    title: "Brain Tumor Diagnosis Using Deep Learning",
    description:
      "A deep learning–based system for classifying brain tumors from MRI scans, exploring the use of AI and medical imaging to support accurate diagnosis.",
    category: "AI",
    tags: ["Python", "Deep Learning", "Medical Imaging", "TensorFlow", "CNN"],
    image: brainTumorImg,
    github: "https://github.com/cawle/Deep-Learning-Based-Diagnosis-Brain-Tumor",
    demo: null,
    featured: true,
    highlightNote: "SCI Research Symposium",
  },
  {
    id: "nlp-lab",
    title: "NLP Text Classification Lab",
    description:
      "A text classification project focused on spam detection and news group classification using multiple ML models, TF-IDF vectorization, and confusion matrices.",
    category: "Data",
    tags: ["Python", "Scikit-learn", "NLP", "TF-IDF", "Machine Learning"],
    image: nlpTextImg,
    github: "https://github.com/cawle/NLP_Lab",
    demo: "https://nlptextclassification.streamlit.app/",
    featured: true,
  },
  {
    id: "digital-marketing-ml",
    title: "Digital Marketing Campaign Optimization",
    description:
      "A Machine Learning project applying Market Basket Analysis, customer segmentation, recommender systems, and anomaly detection to optimize marketing strategies.",
    category: "Data",
    tags: ["Python", "Scikit-learn", "Pandas", "K-Means", "Data Analysis"],
    image: digitalMarketingImg,
    github: "https://github.com/cawle/Machine-Learning-Group_Project",
    demo: "https://digitalmarketingcampaign.streamlit.app/",
    featured: true,
  },
  {
    id: "data-mining-framework",
    title: "Digital Marketing Data Mining Framework",
    description:
      "An end-to-end analytical framework integrating clustering, recommendation systems, association rule mining, and anomaly detection for marketing decisions.",
    category: "Data",
    tags: ["Python", "Scikit-learn", "Pandas", "MLxtend", "Data Mining"],
    image: dataMiningImg,
    github: "https://github.com/cawle/Data-Mining-Group-Project",
    demo: "https://ifoodmarketingintelligence.streamlit.app/",
    featured: true,
  },
  {
    id: "oceangate",
    title: "OceanGate Real Estate Platform",
    description:
      "A complete multi-role real estate system with admin, agent, and buyer dashboards, supporting property listings, approvals, payments, and workflows.",
    category: "Web",
    tags: ["React", "TypeScript", "Tailwind CSS", "Supabase", "Stripe"],
    image: oceangateImg,
    github: "https://github.com/cawle/OceanGate-Real-Estate",
    demo: "https://lnkd.in/dKsnMd7C",
    featured: false,
  },
  {
    id: "jusmov",
    title: "JUSMOV — Movie Streaming Platform",
    description:
      "A modern movie platform allowing users to browse, watch, and review films, with a complete admin panel for content management.",
    category: "Web",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
    image: jusmovImg,
    github: "https://github.com/cawle/JUSMOV",
    demo: "https://jusmov.netlify.app",
    featured: false,
  },
  {
    id: "tirotext",
    title: "TiroText — Smart Text Analysis Tool",
    description:
      "A real-time text analysis web application built with Angular. Provides instant insights including word, character, sentence, and paragraph counts, reading time estimation, and frequent word visualization with charts. Features secure cloud storage with Supabase, email and Google authentication, and a persistent light/dark mode.",
    category: "Web",
    tags: ["Angular", "TypeScript", "Supabase", "Chart.js", "Tailwind CSS"],
    image: "https://i.postimg.cc/zf7s8xFM/screencapture-localhost-60318-auth-2026-03-24-20-51-07.png",
    github: "https://github.com/cawle/TiroText.git",
    demo: "https://tirotextcounter.netlify.app/dashboard",
    featured: false,
  },
  {
    id: "myexpense",
    title: "MyExpense — Android Expense Manager",
    description:
      "A native Android application that helps employees record work-related trips and manage expenses efficiently, with local SQLite storage, CRUD operations, and search functionality.",
    category: "Mobile",
    tags: ["Android", "Java", "SQLite", "Mobile Dev", "CRUD"],
    image: "https://i.postimg.cc/J0hgTDQY/My-Expense-project.png",
    github: "https://github.com/cawle/MyExpense---Android-Expense-Tracking-Application.git",
    demo: null,
    featured: false,
  },
  {
    id: "carbon-footprint",
    title: "Carbon Footprint Calculator",
    description:
      "A web-based tool that calculates personal carbon emissions based on electricity usage, diet, flights, and vehicle activity, with secure authentication and interactive charts.",
    category: "Web",
    tags: ["PHP", "JavaScript", "HTML", "CSS", "Chart.js"],
    image: carbonFootprintImg,
    github: "https://lnkd.in/dayAC-3V",
    demo: null,
    featured: false,
  },
];

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    description: "Core languages used across coursework, web systems, mobile apps, and analysis.",
    items: ["Python", "JavaScript", "TypeScript", "PHP", "Java", "SQL"],
  },
  {
    category: "Frontend Development",
    description: "Component-driven interfaces, responsive styling, and data visualization.",
    items: ["HTML", "CSS", "Tailwind CSS", "React.js", "Next.js", "Angular", "Vite", "Chart.js"],
  },
  {
    category: "Backend & Databases",
    description: "Server-side logic, relational storage, authentication, and payment integrations.",
    items: ["Node.js", "PHP", "SQL", "SQLite", "Supabase", "Stripe"],
  },
  {
    category: "Data Science & Machine Learning",
    description: "Libraries and workflows for modeling, text processing, and mining datasets.",
    items: [
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "MLxtend",
      "Deep Learning",
      "CNN",
      "NLP",
      "TF-IDF",
      "Data Analysis",
      "Data Mining",
    ],
  },
  {
    category: "Mobile, CMS & Analytics Tools",
    description: "Native mobile development and practical business analytics tools.",
    items: ["Android (Java)", "WordPress", "Tableau", "Microsoft Excel"],
  },
  {
    category: "Work Style",
    description: "Interpersonal strengths developed through student leadership and team projects.",
    items: ["Communication", "Teamwork", "Problem Solving", "Creativity"],
  },
];

export const aiAutomation = {
  title: "AI Automation & AI Agents",
  meta: "Practical workflow experience",
  description:
    "Practical experience using Anthropic Claude and Claude Cowork AI agents to automate repetitive tasks and improve day-to-day workflows, including during my internship at MPH Bookstores.",
  items: [
    "Anthropic Claude",
    "Claude Cowork",
    "AI Agents",
    "Workflow Automation",
    "Task Automation",
  ],
};

export const mlAlgorithms: string[] = [
  "Linear Regression",
  "Logistic Regression",
  "Decision Trees",
  "Random Forest",
  "K-Means Clustering",
  "Naive Bayes",
  "Support Vector Machines (SVM)",
  "Neural Networks",
  "Gradient Boosting",
  "K-Nearest Neighbors (KNN)",
  "Principal Component Analysis (PCA)",
  "Recurrent Neural Networks (RNN)",
  "Long Short-Term Memory (LSTM)",
  "Natural Language Processing (NLP)",
  "Reinforcement Learning",
  "Association Rule Learning",
  "Gaussian Mixture Models (GMM)",
  "Word Embeddings",
];

export interface EducationItem {
  year: string;
  title: string;
  specialization?: string;
  institution: string;
  location: string;
  links: { label: string; url: string }[];
  image: string;
}

export const education: EducationItem[] = [
  {
    year: "2026",
    title: "Bachelor in Computer Science (Honours)",
    specialization: "Specialisation in Data Science",
    institution: "Albukhary International University (AIU)",
    location: "Kedah, Malaysia",
    links: [{ label: "aiu.edu.my", url: "https://aiu.edu.my/" }],
    image: aiuLogo,
  },
  {
    year: "2023",
    title: "Pre-University (English | IELTS)",
    institution: "AIU Language Center",
    location: "Kedah, Malaysia",
    links: [{ label: "AIU Language Center", url: "https://www.instagram.com/aiulanguagecentre/?hl=en" }],
    image: aiuLanguage,
  },
  {
    year: "2021",
    title: "High Secondary School",
    institution: "Hirgal Primary and Secondary School",
    location: "Mogadishu, Somalia",
    links: [{ label: "Hirgal School", url: "https://www.facebook.com/HIRGALSCHOOLS" }],
    image: hirgalSchool,
  },
  {
    year: "2017",
    title: "Primary School",
    institution: "Ain Shams Primary and Secondary School (ASPASS) and Galdogob School",
    location: "Galdogob, Somalia",
    links: [
      { label: "Ain Shams School", url: "https://www.facebook.com/Ainshamsischool" },
      { label: "Galdogob School", url: "https://www.facebook.com/galdogobschool/" },
    ],
    image: primarySchool,
  },
];

export interface AwardItem {
  year: string;
  title: string;
  organization: string;
  description: string;
  link?: string;
  image: string;
}

export const awards: AwardItem[] = [
  {
    year: "2025",
    title: "Dean's List Award",
    organization: "Albukhary International University",
    description:
      "Awarded for outstanding academic excellence and exceptional performance in the Computer Science program.",
    link: "https://i.postimg.cc/Vsbs760p/Whats-App-Image-2025-12-19-at-12-47-08-AM.jpg",
    image: "https://i.postimg.cc/Vsbs760p/Whats-App-Image-2025-12-19-at-12-47-08-AM.jpg",
  },
  {
    year: "2025",
    title: "Best Treasurer Award",
    organization: "Somali Students Community, Albukhary International University",
    description:
      "Awarded for dedication, transparency, and leadership while serving as Treasurer.",
    link: "https://www.linkedin.com/in/abdullahi-mohamed-ali-451562176/recent-activity/all/",
    image: treasurerAward,
  },
  {
    year: "2025",
    title: "Greatest Appreciation — SCI Research Symposium",
    organization: "School of Computing & Informatics, Albukhary International University",
    description:
      "Presented research titled \"Brain Tumor Diagnosis Using Deep Learning,\" marking the beginning of a research journey in AI and medical imaging.",
    link: "https://www.linkedin.com/in/abdullahi-mohamed-ali-451562176/recent-activity/all/",
    image: researchSymposium,
  },
];

export interface CertificationItem {
  year: string;
  title: string;
  institution: string;
  description?: string;
  link?: string;
  image: string;
}

export const certifications: CertificationItem[] = [
  {
    year: "2025",
    title: "Introduction to Data Analytics",
    institution: "IBM on Coursera",
    link: "https://www.coursera.org/account/accomplishments/verify/TLK2YRJZZXU6",
    image: ibmAnalyticsCert,
  },
  {
    year: "2025",
    title: "Introduction to Tableau",
    institution: "Tableau on Coursera",
    link: "https://www.coursera.org/account/accomplishments/verify/KKRDKHNOAV8X",
    image: tableauCert,
  },
  {
    year: "2025",
    title: "Microsoft Excel Workshop",
    institution: "SoftNex, TechNexus Club & 3ZERO Club, Albukhary International University",
    description:
      "Participated in Microsoft Excel Workshop organized by SoftNex in collaboration with TechNexus Club and 3ZERO Club, held on 2nd November 2025 at Albukhary International University.",
    link: "https://www.instagram.com/softnex.organization/",
    image: "https://i.postimg.cc/zf0wP76f/Screenshot-2025-12-19-005733.png",
  },
  {
    year: "2025",
    title: "Treasurer Service Certificate",
    institution: "Somali Students Community, Albukhary International University",
    link: "https://www.instagram.com/aiu.somali.students/",
    image: treasurerCert,
  },
  {
    year: "2023",
    title: "Pre-University (English | IELTS)",
    institution: "AIU Language Center, Kedah, Malaysia",
    link: "https://www.instagram.com/aiulanguagecentre/?hl=en",
    image: ieltsCert,
  },
  {
    year: "2022",
    title: "WordPress 5",
    institution: "Hurbad Institute of Technology",
    link: "https://hurbad.com/",
    image: wordpressCert,
  },
  {
    year: "2019",
    title: "Journalism",
    institution: "Midnimo College, Somalia",
    link: "https://www.midnimocollege.org/",
    image: journalismCert,
  },
  {
    year: "2019",
    title: "Nursing",
    institution: "Midnimo College, Somalia",
    link: "https://www.midnimocollege.org/",
    image: nursingCert,
  },
];
