import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// Splash Screen
const splashScreen = {
  enabled: false,
  animation: splashAnimation,
  duration: 1500
};

// Illustration
const illustration = {
  animated: true
};

// Greeting Section
const greeting = {
  username: "Hashir Yamin",
  title: "Hi, I'm Hashir Yamin",
  subTitle: emoji(
    "Full-Stack Web, Mobile & AI Developer building production-ready applications, secure APIs, AI agents, chatbots and retrieval-augmented systems."
  ),
  resumeLink: `${process.env.PUBLIC_URL}/Hashir-CV.pdf`,
  displayGreeting: true
};

// Social Media Links
const socialMediaLinks = {
  github: "https://github.com/hashiryamin",
  linkedin: "https://linkedin.com/in/HashirYamin",
  gmail: "hashiryamin@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  display: true
};

// Skills Section
const skillsSection = {
  title: "What I Do",
  subTitle:
    "I BUILD PRODUCTION-READY WEB, MOBILE, BACKEND AND AI-POWERED APPLICATIONS",
  skills: [
    emoji(
      "⚡ Build responsive cross-platform mobile applications using Flutter and Dart"
    ),
    emoji(
      "⚡ Develop full-stack web platforms and secure REST APIs using React.js, Node.js, Express.js and Python"
    ),
    emoji(
      "⚡ Design PostgreSQL databases, authentication systems, role-based access controls and offline synchronization workflows"
    ),
    emoji(
      "⚡ Build AI agents and chatbots for task automation, intelligent assistance and conversational workflows"
    ),
    emoji(
      "⚡ Develop retrieval-augmented generation systems using document processing, embeddings, vector search and contextual responses"
    ),
    emoji(
      "⚡ Apply machine-learning techniques for prediction, classification and intelligent application features"
    )
  ],
  softwareSkills: [
    {
      skillName: "Flutter",
      fontAwesomeClassname: "fas fa-mobile-alt"
    },
    {
      skillName: "Dart",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "React.js",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node-js"
    },
    {
      skillName: "Express.js",
      fontAwesomeClassname: "fas fa-server"
    },
    {
      skillName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "PostgreSQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "REST APIs",
      fontAwesomeClassname: "fas fa-exchange-alt"
    },
    {
      skillName: "AI Agents",
      fontAwesomeClassname: "fas fa-robot"
    },
    {
      skillName: "Chatbots",
      fontAwesomeClassname: "fas fa-comments"
    },
    {
      skillName: "RAG Systems",
      fontAwesomeClassname: "fas fa-search"
    },
    {
      skillName: "Machine Learning",
      fontAwesomeClassname: "fas fa-brain"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    }
  ],
  display: true
};

// Education Section
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Bahria University",
      logo: require("./assets/images/bahria-university.png"),
      subHeader: "Bachelor of Science in Computer Science",
      duration: "January 2022 – December 2025",
      desc: "Completed a Bachelor of Science in Computer Science with a focus on software development, mobile applications, web technologies, databases and intelligent systems.",
      descBullets: [
        "Developed practical projects using Flutter, React.js, Node.js, Python, Java and PostgreSQL.",
        "Studied software engineering, database systems, mobile application development, artificial intelligence and machine learning.",
        "Built full-stack, mobile and AI-powered applications as part of academic and independent development work."
      ]
    }
  ]
};  

// Proficiency Section
const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Flutter & Mobile Application Development",
      progressPercentage: "90%"
    },
    {
      Stack: "Full-Stack Web Development",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend APIs & Database Development",
      progressPercentage: "100%"
    },
    {
      Stack: "AI Agents & Chatbot Development",
      progressPercentage: "88%"
    },
    {
      Stack: "RAG & Document-Based AI Systems",
      progressPercentage: "88%"
    },
    {
      Stack: "Machine Learning Integration",
      progressPercentage: "90%"
    }
  ],
  displayCodersrank: false
};

// Work Experience Section
const workExperiences = {
  display: true,
  experience: [
    {
      role: "Full-Stack Web, Mobile & AI Developer",
      company: "RIA Systems",
      companylogo: require("./assets/images/ria-systems.png"),
      date: "START MONTH YEAR – PRESENT",
      desc: "Worked on full-stack web applications, mobile applications and AI-powered solutions.",
      descBullets: [
        "Developed and integrated full-stack web and mobile application features across frontend and backend systems.",
        "Built REST APIs, authentication workflows, database operations and third-party service integrations.",
        "Worked on AI agents, chatbots and task-oriented conversational automation workflows.",
        "Tested, debugged and improved application functionality, integrations and deployment readiness."
      ]
    },
    {
      role: "Full-Stack Application Developer",
      company: "Essor",
      companylogo: require("./assets/images/essor.png"),
      date: "June 2025 – June 2026",
      desc: "Built production-ready full-stack web and cross-platform mobile application features.",
      descBullets: [
        "Developed reusable React.js and Flutter application features for web and mobile platforms.",
        "Built REST APIs, PostgreSQL data models, middleware, validation logic and business workflows.",
        "Implemented JWT and Firebase authentication with approval flows and role-based access control.",
        "Integrated frontend applications with backend APIs, databases, local storage and third-party services."
      ]
    }
  ]
};

// GitHub Open-Source Section
const openSource = {
  showGithubProfile: "false",
  display: false
};

// Projects Section
const bigProjects = {
  title: "Featured Projects",
  subtitle:
    "COMPLETED 50+ PROJECTS, SOME OF THE PROJECTS I HAVE WORKED ON ARE THESE.",

  projects: [
    {
      image: require("./assets/images/projects/tooti.png"),
      projectName: "Tooti Language Learning App",
      projectDesc:
        "A scalable language-learning platform featuring lessons, XP, streaks, rewards, subscriptions, multilingual content and a flexible content-management architecture.",
      technologies: ["Flutter", "Node.js", "PostgreSQL", "JWT", "REST API"]
    },

    {
      image: require("./assets/images/projects/healthcare-app.png"),
      projectName: "Sehat Healthcare Prediction App",
      projectDesc:
        "A cross-platform healthcare application that predicts diabetes and hypertension risks and provides personalized workout recommendations.",
      technologies: [
        "Flutter",
        "Django",
        "Python",
        "PostgreSQL",
        "Machine Learning"
      ]
    },

    {
      image: require("./assets/images/projects/expense-tracker.png"),
      projectName: "Expense Tracker",
      projectDesc:
        "A full-stack financial tracking application with secure authentication, transaction management, balance calculation, deletion and pull-to-refresh functionality.",
      technologies: [
        "React Native",
        "Node.js",
        "Express",
        "Neon PostgreSQL",
        "Clerk",
        "Redis"
      ]
    },
    {
      image: require("./assets/images/projects/fito-live.png"),
      projectName: "Fito Live",
      projectDesc:
        "Reconstructed and rebranded an existing live-streaming application, replaced API integrations and updated the application structure and interface.",
      technologies: ["Java", "Kotlin", "XML", "Firebase", "REST API"]
    },
    {
      // image: require("./assets/images/projects/zoon-app.png"),
      image: require("./assets/images/projects/zoon-app.png"),
      projectName: "ZOON Investment & Rewards App",
      projectDesc:
        "A complete Flutter app featuring authentication, investments, wallet transactions, rewards, lottery, leaderboard, Shopify integration, and responsive Figma-based UI.",
      technologies: ["Flutter", "Dart", "Riverpod", "Material UI", "Figma"]
    },
    {
      image: require("./assets/images/projects/dictionary.png"),
      projectName: "Dictionary Application",
      projectDesc:
        "An Android dictionary application with API-based meanings, offline caching, word-of-the-day functionality and push notifications.",
      technologies: ["Kotlin", "MVVM", "Retrofit", "SQLite", "REST API"]
    },
    {
      image: require("./assets/images/projects/habit-tracker.png"),
      projectName: "Habit Tracker",
      projectDesc:
        "A productivity application that allows users to create, update, track and receive reminders for their daily habits.",
      technologies: ["Java", "Firebase", "SQLite", "Android Notifications"]
    },
    {
      image: require("./assets/images/projects/kids-learning.png"),
      projectName: "Kids Learning Application",
      projectDesc:
        "An interactive educational application featuring mathematics, English and shape-based activities with progress tracking.",
      technologies: ["Flutter", "Dart", "Firebase"]
    },

    {
      image: require("./assets/images/projects/fitness-app.png"),
      projectName: "Fitness Application Reconstruction",
      projectDesc:
        "Studied and reconstructed the interface and navigation flow of a large-scale fitness application with responsive Android layouts.",
      technologies: ["Java", "XML", "Android Studio"]
    },
    {
      image: require("./assets/images/gsin.png"),
      projectName: "Governor Sindh Student & Faculty Apps",
      projectDesc:
        "Android applications for students and faculty to manage assignments, lectures, announcements and academic information with real-time updates.",
      technologies: ["Java", "XML", "Firebase", "PostgreSQL", "SQLite"]
    }
  ],

  display: true
};

// Achievements and Certifications
const achievementSection = {
  title: emoji("Achievements & Certifications 🏆"),
  subtitle:
    "Professional experience, technical learning and career-development milestones.",

  achievementsCards: [
    {
      title: "Mobile Application Developer – Essor",
      subtitle:
        "Professional experience developing mobile applications, backend systems, databases and intelligent application features.",
      image: require("./assets/images/internCertificate.png"),
      imageAlt: "Essor Mobile Application Developer Certificate",
      footerLink: []
    }
  ],

  display: true
};

// Blog Section
const blogSection = {
  title: "Blogs",
  subtitle:
    "Articles and technical lessons from mobile, backend and application development.",
  displayMediumBlogs: "false",
  blogs: [],
  display: false
};

// Talks Section
const talkSection = {
  title: "Talks",
  subtitle: emoji(
    "Sharing technical knowledge and practical development lessons."
  ),
  talks: [],
  display: false
};

// Podcast Section
const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "Technology, application development and digital products.",
  podcast: [],
  display: false
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Download my resume to learn more about my experience and skills.",
  display: true
};

// Contact Section
const contactInfo = {
  title: emoji("Contact Me"),
  subtitle:
    "Have a mobile or web application project in mind? Feel free to contact me.",
  number: "+92 311 2943102",
  email_address: "hashiryamin@gmail.com"
};

// Twitter Section
const twitterDetails = {
  userName: "hashiryamin",
  display: false
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
