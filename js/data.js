/* ==========================================================================
   HH'Sohag portfolio: ALL editable content lives in this one file.
   --------------------------------------------------------------------------
   How to read the comments:
     [PLACEHOLDER]  = information I (the developer) do not have. Replace it.
     [VERIFIED]     = taken from your existing project or from your brief.
   Leave a text value as "" to hide it, or delete a whole list item to remove it.
   ========================================================================== */
window.PORTFOLIO = {

  /* ---------- Site-wide settings ---------- */
  site: {
    /* Show the small "setup note" boxes (e.g. how to activate the contact form).
       Set to false once everything is configured. */
    showSetupNotes: true
  },

  /* ---------- Personal details ---------- */
  person: {
    name: "MD Hasibul Hasan Sohag",                 /* [VERIFIED] */
    role: "Aspiring Frontend Developer",             /* [VERIFIED] */
    location: "Dhaka, Bangladesh",                   /* [VERIFIED] */
    //status: "Open to internships",                   /* [VERIFIED] from the previous version; edit or clear if it changes */
    brand: "HH’S",
    signature: "HH’Sohag",
    eyebrow: "A SPACE WHERE CODE MEETS CREATIVITY",
    typing: { before: "Hi, I’m ", name: "MD Hasibul Hasan Sohag", after: "." },
    tagline: "I build clean, fast and thoughtful interfaces for the web.",
    heroIntro: "A curious mind with a passion for technology, thoughtful design, and the art of building for the web, CSS and JavaScript, and I’m especially drawn to UI/UX design.",
    intro: "Computer Science and Engineering student focused on frontend development, UI/UX design and modern web technologies.",
    avatar: "assets/images/hasibul.jpg",             /* replace assets/images/hasibul.jpg and hasibul.webp with a new photo */
    cv: ""                                           /* [PLACEHOLDER] e.g. "assets/cv/Hasibul-CV.pdf". Leave "" to hide the CV button. */
  },

  /* ---------- Home page: quick facts next to the About preview ---------- */
  home: {
    aboutPreview: [
       "I’m passionate about the intersection of technology and creativity. I enjoy exploring how thoughtful design and well-written code can come together to create digital experiences that are both visually engaging and easy to use.",

  "My portfolio is a reflection of that journey — designed and developed from the ground up. It brings together my interests, evolving skills, and the projects I create as I continue to explore the world of web development."
    ],
    facts: [
      { label: "Based in", value: "Dhaka, Bangladesh" },
      { label: "Home-Town", value: "Chapainawabganj, Bangladesh" },
{ label: "Education", value: "Computer Science & Engineering, United International University" },
      { label: "Focus", value: "Frontend development and UI/UX design" },
      { label: "Building now", value: "This portfolio website" }
    ],
    /* ids from the skills list below, shown on the home page */
    featuredSkills: ["html5", "css3", "javascript", "git", "github", "vscode"],
    /* how many projects to show on the home page */
    featuredProjectCount: 3
  },

  /* ---------- About page ---------- */
  about: {
    intro: [
    "I’m MD Hasibul Hasan Sohag, a Computer Science and Engineering student from Dhaka, Bangladesh, at United International University.",
  "I’m drawn to frontend development and UI/UX design, and I enjoy turning ideas into clean, fast, and thoughtful interfaces using modern web technologies."
    ],
    background: {
      text: [
        "Based in Dhaka, Bangladesh, I have a background in Computer Science and Engineering. My studies have helped me develop a foundation in computing, while web development gives me an opportunity to turn that knowledge into practical digital experiences.",

  "I’m particularly interested in the details that make an interface effective — from thoughtful spacing and typography to visual contrast, usability, and smooth interactions. I believe great design is built through careful attention to these small details."
      ],
      facts: [
        { label: "Location", value: "Dhaka, Bangladesh" },
        { label: "University", value: "United International University" },
        { label: "Degree", value: "Computer Science & Engineering" },
        
      ]
    },
    /* Two journeys: education, and the technology side. Add or remove items freely. */
    educationJourney: [
      { title: "Starting Computer Science and Engineering", text: "Began my bachelor’s degree in CSE at United International University in Dhaka in 2023." },
      { title: "Building the fundamentals", text: "Studying computer science alongside my coursework to understand how software works beneath the surface." },
      { title: "Aiming for a developer role", text: "Growing toward a Frontend or Software Developer position." }
    ],
    technologyJourney: [
      { title: "Learning the foundations of the web", text: "Working with HTML, CSS and JavaScript to understand how interfaces are structured, styled and brought to life." },
      { title: "Picking up the developer toolkit", text: "Using VS Code, Git and GitHub to write, track and publish my work." },
      { title: "Building this portfolio", text: "Designing and coding this site from scratch in plain HTML, CSS and JavaScript." }
    ],
    do: [
      { icon: "code", title: "Frontend Development", text: "Semantic, accessible and responsive interfaces built with HTML, CSS and JavaScript." },
      { icon: "design", title: "UI/UX Design", text: "Layouts with clear hierarchy, careful spacing and considered interactions." },
      { icon: "layers", title: "Software Development", text: "Applying computer science fundamentals to write clear, maintainable code." },
      { icon: "globe", title: "Modern Web Technologies", text: "Following current tools and browser features, and using them where they genuinely help." },
      { icon: "lock", title: "Cyber Security", text: "Understanding the basics of web security and implementing best practices to protect user data and privacy." }
    ],
    /* Deep-dive panels for the two focus areas */
    focusAreas: [
      { icon: "code", title: "Frontend Development", text: "Turning a design into something that works in the browser.",
        points: ["Semantic HTML that makes sense without styling", "Responsive layouts for phones, tablets and desktops", "Plain JavaScript for interaction, without heavy frameworks", "Accessibility basics: keyboard use, focus and contrast"] },
      { icon: "design", title: "UI/UX Exploration", text: "Learning why some interfaces feel effortless and others don’t.",
        points: ["Visual hierarchy, spacing and typography", "Consistent colour and component systems", "Motion that explains rather than decorates", "Designing for how people actually read and navigate"] }
    ],
    tech: ["html5", "css3", "javascript", "git", "github", "vscode"],
    interests: ["Frontend development", "UI/UX design", "Accessible interfaces", "Web performance", "Modern CSS", "Software development"],
    exploring: [
      { title: "Modern JavaScript", text: "Going deeper into the language and how the browser runs it.", tags: ["JavaScript"] },
      { title: "UI/UX Design", text: "Studying hierarchy, typography and interaction patterns.", tags: ["Design", "Typography"] },
      { title: "Accessible, fast interfaces", text: "Making sites work for everyone and load quickly.", tags: ["Accessibility", "Performance"] }
    ],
    quote: { text: "I build *clean, fast and thoughtful* interfaces for the web.", by: "HH_Sohag" },
    vision: { text: "I want to grow into a frontend and software developer who builds interfaces people enjoy using. If you’re working on something thoughtful, I’d love to hear about it.", cta: "Let’s talk" }
  },

  /* ---------- Links ---------- */
  social: {
    github: "https://github.com/Hh-Sohag",   /* [VERIFIED] */
    linkedin: "https://www.linkedin.com/in/hasibul-hasan-sohag-a905143a6/",                            /* [PLACEHOLDER] your LinkedIn profile URL */
    facebook: "",                             /* [PLACEHOLDER] your Facebook profile URL */
    instagram: "https://www.instagram.com/hh_sohag/",                           /* [PLACEHOLDER] your Instagram profile URL */
    email: "mdhasansohag27@gmail.com"                               /* [PLACEHOLDER] your public email address */
  },

  /* ---------- Contact form ---------- */
  contact: {
    /* The form is NOT connected to anything until you set this.
       1. Create a free form endpoint (for example at formspree.io).
       2. Paste the endpoint URL below, e.g. "https://formspree.io/f/xxxxxxxx".
       The form sends JSON and expects a JSON reply, which is what Formspree does.
       With no endpoint but a public email set above, the form opens the visitor's
       email app with the message filled in instead. */
    formEndpoint: ""                          /* [PLACEHOLDER] */
  },

  /* ---------- Skills page ----------
     Do not add percentages or "years of experience". Names only.
     `icon` ids come from js/icons.js (tech logos or line icons). */
  skills: [
    { id: "frontend", title: "Frontend Development", blurb: "The core languages I build with.",
      items: [
        { id: "html5", name: "HTML5", icon: "html5", text: "Semantic structure, accessible markup and clean page layout." },
        { id: "css3", name: "CSS3", icon: "css3", text: "Flexbox and Grid layouts, custom properties, responsive design and animation." },
        { id: "javascript", name: "JavaScript", icon: "javascript", text: "DOM scripting, interactivity and building features in plain JavaScript." }
      ] },
    { id: "tools", title: "Tools & Platforms", blurb: "What I use to write, track and publish my work.",
      items: [
        { id: "git", name: "Git", icon: "git", text: "Version control for tracking changes to my projects." },
        { id: "github", name: "GitHub", icon: "github", text: "Hosting repositories and publishing projects." },
        { id: "vscode", name: "VS Code", icon: "vscode", text: "My everyday editor, with Live Server for local previews." }
      ] },
    { id: "design", title: "Design & Creative Interests", blurb: "The design side of the web that I enjoy exploring.",
      items: [
        { id: "uiux", name: "UI/UX Design", icon: "design", text: "Studying hierarchy, typography, spacing and interaction patterns." },
        { id: "responsive", name: "Responsive Web Design", icon: "responsive", text: "Layouts that adapt cleanly from small phones to wide desktops." },
        { id: "interface", name: "Interface Design", icon: "interface", text: "Cards, buttons and components that share one consistent visual system." }
      ] },
    { id: "learning", title: "Currently Learning", blurb: "Where my attention is right now.", learning: true,
      items: [
        { id: "modern-js", name: "Modern JavaScript", icon: "code", text: "Going deeper into the language and how the browser runs it." },
        { id: "ux-study", name: "UI/UX Principles", icon: "design", text: "Hierarchy, typography and interaction patterns." },
        { id: "a11y", name: "Accessibility", icon: "accessibility", text: "Building interfaces that work with a keyboard and assistive technology." },
        { id: "perf", name: "Web Performance", icon: "performance", text: "Keeping pages light and fast to load." }
      ] }
  ],
  skillsNote: "I don’t rate myself with percentages. Everything listed here is something I actively use or study, and the list grows as I build more.",

  /* ---------- Projects ----------
     To add a project: copy one object, fill it in, and put it in the list.
       category : "web" | "uiux" | "other"
       image    : path to a screenshot (e.g. "assets/images/projects/my-app.webp"), or "" for the placeholder preview
       live     : live demo URL, or ""   (shows a disabled "Live demo soon" button)
       repo     : GitHub repository URL, or ""
       placeholder : true marks an example slot. Delete those entries when you add real projects. */
  projectCategories: [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Development" },
    { id: "uiux", label: "UI/UX" },
    { id: "other", label: "Other Projects" }
  ],
  projects: [
    { id: "portfolio", featured: true, category: "web",
      title: "HH’Sohag Portfolio Website",
      desc: "My personal portfolio: seven responsive pages with an aurora dark theme, a light theme, a typewriter hero, a filterable project showcase and an accessible contact form. Built from scratch with no frameworks.",
      tech: ["HTML5", "CSS3", "JavaScript", "SVG"],
      image: "assets/images/projects/portfolio-preview.jpg",
      imageAlt: "Screenshot of the HH’Sohag portfolio home page",
      live: "",    /* [PLACEHOLDER] add the GitHub Pages address once it is published */
      repo: "https://github.com/Hh-Sohag/Website_HH-S" },   /* [VERIFIED] */

    { id: "ph-web", featured: true, category: "Clone Website",
      title: "Amazon Website Clone(NexGen)",
      desc: "Developed a frontend clone of Amazon, recreating its familiar e-commerce layout and visual structure. The project helped me practice webpage layout, styling, navigation, and responsive design.",
      tech: ["HTML", "CSS",], 
      image:"assets/images/amazon-clone.png",
       live: "",
        repo: "https://github.com/Hh-Sohag/Amazon-NexGen-_Full-Project" },

    { id: "ph-web", featured: true, category: "DayMate Web",
      title: "24-Hour Daily Planner",
      desc: "Placeholder. Add a screenshot, a short description, the technologies used and your A 24-hour daily planner built with plain HTML, CSS and JavaScript (no frameworks). A live animated landscape follows the time of day, a different character appears every hour, and your routine, calendar, alarms and progress live beside it.",
      tech: ["HTML", "CSS", "JavaScript"], 
      image: "assets/images/daymate.png",
       live: "", 
       repo: "https://github.com/Hh-Sohag/DayMate_HHS" },
       
       //UI UX Project

    {
  id: "Medivora",
  featured: true,
  category: "Healthcare UI/UX",
  title: "MEDIVORA – Healthcare Platform",
  desc: "Designed a modern healthcare platform focused on accessibility, simplicity, and user experience. Created a clean interface with intuitive navigation, organized medical information, and user-friendly interactions.",
  tech: ["Figma", "Wireframing", "Prototyping", "Auto Layout"],
  image: "assets/images/MEDIVORA-design.png",
  live: "",
  repo: "https://github.com/Hh-Sohag/MEDIVORA-design"
},

{
  id: "Nexora",
  featured: true,
  category: "Digital Platform UI/UX",
  title: "NEXORA – Digital Platform",
  desc: "Created a modern digital platform design concept featuring a sleek interface, intuitive navigation, and carefully structured layouts. Focused on visual hierarchy, responsive design, and consistent user interactions.",
  tech: ["Figma", "UI Design", "UX Research", "Design Systems"],
  image: "assets/images/NEXORA-design.png",
  live: "",
  repo: "https://github.com/Hh-Sohag/NEXORA-design"
},

{
  id: "Shopora",
  featured: true,
  category: "E-commerce UI/UX",
  title: "SHOPORA – Shopping Platform",
  desc: "Designed a modern e-commerce shopping experience with organized product categories, attractive product displays, intuitive browsing, and a streamlined checkout flow. Focused on usability and responsive layouts.",
  tech: ["Figma", "User Flow", "Interactive Prototyping", "Responsive Design"],
  image: "assets/images/SHOPORA-design.png",
  live: "",
  repo: "https://github.com/Hh-Sohag/SHOPORA-design"
},

{
  id: "Voguehaus",
  featured: true,
  category: "Fashion UI/UX",
  title: "VOGUEHAUS – Desktop Prototype",
  desc: "Designed a premium fashion e-commerce desktop prototype featuring elegant typography, refined layouts, and sophisticated product showcases. Focused on luxury aesthetics, intuitive navigation, and a seamless shopping experience.",
  tech: ["Figma", "Adobe Photoshop", "Components", "Visual Design"],
  image: "assets/images/VOGUEHAUS-design.png",
  live: "",
  repo: "https://github.com/Hh-Sohag/VOGUEHAUS-design"
},


  ],

  /* ---------- Experience page ----------
     Learning and personal projects only. Add real jobs or internships here only when they are real. */
  experience: [
    { kind: "Education", period: "2023 – Present", title: "Bachelor’s degree in Computer Science and Engineering", place: "United International University, Dhaka",
      text: "Studying the foundations of computing and software development, which gives me the base for everything I build." },
    { kind: "Learning", period: "Self-directed", title: "Computer science learning journey", place: "",
      text: "Alongside my coursework I explore how software is designed and built, with a particular interest in the part people see and touch: the interface." },
    { kind: "Learning", period: "Self-directed", title: "Technical learning: the web foundations", place: "HTML · CSS · JavaScript",
      text: "Learning how pages are structured with HTML, styled with CSS and made interactive with JavaScript, plus Git, GitHub and VS Code as my everyday toolkit." },
    { kind: "Personal project", period: "Personal project", title: "HH’Sohag portfolio website", place: "github.com/Hh-Sohag/Website_HH-S", link: "https://github.com/Hh-Sohag/Website_HH-S",
      text: "Designed and coded this site from scratch: responsive layouts, light and dark themes, keyboard-friendly navigation and content managed from a single data file." },
    { kind: "Practice", period: "Learning by building", title: "Practical experience through building", place: "",
      text: "I learn best by making things, so each project is practice in planning a layout, solving a problem in code, testing it on different screen sizes and publishing it." },
    { kind: "Now", period: "Now", title: "Current professional focus", place: "",
      text: "Strengthening my JavaScript, UI/UX and accessibility skills, adding projects to this portfolio, and working toward a Frontend or Software Developer role." }
  ],
  experienceNote: "This page documents my education, learning and personal projects. I don’t have professional work experience yet, and I’d rather show that honestly than pad it. Internship and job entries will appear here when they’re real.",

  /* ---------- Achievements page ----------
     Only verified items. `placeholder: true` shows a dashed "add yours" card. */
  achievements: [
   {
    id: "academic",
    icon: "cap",
    title: "Academic Background",
    blurb: "My educational journey.",
    items: [
      {
        title: "Bachelor's Degree in Computer Science and Engineering",
        text: "United International University, Dhaka, Bangladesh."
      },
      {
        meta: "2020",
        title: "Higher Secondary Certificate",
        text: "Nawabganj Government College. Science background."
      },
      {
        meta: "2018",
        title: "Secondary School Certificate",
        text: "Completed secondary education in Science."
      }
    ]
  },

  {
    id: "personal",
    icon: "flag",
    title: "Personal Milestones",
    blurb: "Important steps in my journey.",
    items: [
      {
        title: "Created the HH’Sohag Identity",
        text: "Developed a personal brand and visual identity for my digital work."
      },
      {
        title: "Started Frontend Development",
        text: "Began creating websites and exploring modern web technologies."
      },
      {
        title: "Explored UI/UX Design",
        text: "Started designing digital interfaces with a focus on usability and visual creativity."
      },
      {
        title: "Built My Portfolio from Scratch",
        text: "Designed and developed my personal portfolio website to showcase my skills and projects."
      }
    ]
  },

  {
    id: "learning",
    icon: "book",
    title: "Learning Milestones",
    blurb: "Skills and knowledge I'm developing.",
    items: [
      {
        title: "Frontend Development",
        text: "Learning HTML, CSS and JavaScript to build responsive and interactive websites."
      },
      {
        title: "UI/UX Design",
        text: "Exploring wireframing, prototyping, typography and interface design."
      },
      {
        title: "Git and GitHub",
        text: "Using version control to manage and publish development projects."
      },
      {
        title: "Computer Science Fundamentals",
        text: "Developing knowledge in programming, algorithms, databases and networking."
      }
    ]
  },

  {
    id: "projects",
    icon: "rocket",
    title: "Projects Completed",
    blurb: "Digital experiences I've created.",
    items: [
      {
        meta: "HTML · CSS · JavaScript",
        title: "HH’Sohag Portfolio Website",
        text: "A personal portfolio website designed and developed from scratch.",
        link: "https://github.com/Hh-Sohag/Website_HH-S",
        linkLabel: "View Repository"
      },
      {
        meta: "HTML · CSS",
        title: "Amazon Website Clone – NexGen",
        text: "A frontend e-commerce clone inspired by Amazon."
      },
      {
        meta: "HTML · CSS · JavaScript",
        title: "DayMate – 24-Hour Daily Planner",
        text: "A daily planning application with routines, calendar, alarms and time-based visual elements."
      },
      {
        meta: "UI/UX Design",
        title: "MEDIVORA – Healthcare Platform",
        text: "A healthcare platform design concept focused on accessibility and usability."
      },
      {
        meta: "UI/UX Design",
        title: "NEXORA – Digital Platform",
        text: "A modern digital platform interface focused on visual hierarchy and intuitive interactions."
      },
      {
        meta: "UI/UX Design",
        title: "SHOPORA – E-commerce Platform",
        text: "An online shopping interface designed around product discovery and user experience."
      },
      {
        meta: "UI/UX Design",
        title: "VOGUEHAUS – Desktop Prototype",
        text: "A premium fashion e-commerce desktop prototype with elegant layouts and product showcases."
      }
    ]
  },

  {
    id: "certs",
    icon: "certificate",
    title: "Certifications",
    blurb: "Courses and professional learning.",
    items: [
      {
        placeholder: true,
        title: "Certifications",
        text: "Verified course certificates and professional credentials will be added here as I complete them."
      }
    ]
  },

  {
    id: "awards",
    icon: "trophy",
    title: "Awards and Recognition",
    blurb: "Academic and professional recognition.",
    items: [
      {
        placeholder: true,
        title: "Awards and Recognition",
        text: "Verified awards, competition achievements and recognition will be added here."
      }
    ]
  }
  ]
};
