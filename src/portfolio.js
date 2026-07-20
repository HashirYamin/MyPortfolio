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
    "Mobile & Full-Stack Application Developer building scalable Flutter, Android, backend and AI-powered applications."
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
    "I BUILD RESPONSIVE MOBILE APPLICATIONS, WEB SYSTEMS, BACKENDS AND DATABASE-DRIVEN PRODUCTS",

skills: [
  emoji(
    "⚡ Build cross-platform mobile applications using Flutter and native Android"
  ),
  emoji(
    "⚡ Develop secure REST APIs using Node.js, Express and Django"
  ),
  emoji(
    "⚡ Work with Firebase, PostgreSQL, MySQL, SQLite and MongoDB"
  ),
  emoji(
    "⚡ Integrate authentication, notifications, offline storage and machine learning models"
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
      skillName: "Java",
      fontAwesomeClassname: "fab fa-java"
    },
    {
      skillName: "Kotlin",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "React Native",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "TypeScript",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "Next.js",
      fontAwesomeClassname: "fab fa-react"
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
      skillName: "Django",
      fontAwesomeClassname: "fas fa-globe"
    },
    {
      skillName: "Firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "PostgreSQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "SQLite",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "MySQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "MongoDB",
      fontAwesomeClassname: "fas fa-leaf"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "Postman",
      fontAwesomeClassname: "fas fa-paper-plane"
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
      logo: require("./assets/images/bu.jpg"),
      subHeader: "Bachelor of Science in Computer Science",
      duration: "June 2021 – June 2025",
      desc:
        "Focused on mobile application development, backend systems, databases, software engineering and intelligent application development.",
      descBullets: [
        "Developed multiple Android, Flutter, React Native and backend projects",
        "Completed a healthcare-focused final year project using Flutter, Django, PostgreSQL and machine learning"
      ]
    }
  ]
};

// Proficiency Section
const techStack = {
  viewSkillBars: true,

  experience: [
    {
      Stack: "Mobile Application Development",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend & REST API Development",
      progressPercentage: "82%"
    },
    {
      Stack: "Database Integration",
      progressPercentage: "85%"
    },
    {
      Stack: "Web Application Development",
      progressPercentage: "75%"
    }
  ],

  displayCodersrank: false
};

// Work Experience Section
const workExperiences = {
  display: true,

  experience: [
    {
      role: "Mobile Application Developer",
      company: "Essor",
      companylogo: require("./assets/images/essor-logo.png"),
      date: "June 2024 – August 2024",
      desc:
        "Developed mobile applications, backend APIs, databases and intelligent application features.",

      descBullets: [
  "Built cross-platform mobile applications using Flutter and Dart",
  "Developed backend APIs using Node.js, Express and PostgreSQL",
  "Integrated Firebase Authentication, Firestore, Realtime Database and notifications",
  "Worked with SQLite, PostgreSQL, MySQL and Hive for application data storage",
  "Integrated trained machine learning models into mobile healthcare applications"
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
    "I BUILD PRODUCTION-READY MOBILE APPS, BACKENDS AND DATA-DRIVEN PRODUCTS",

  projects: [
    {
      image: require("./assets/images/projects/tooti.png"),
      projectName: "Tooti Language Learning App",
      projectDesc:
        "A scalable language-learning platform featuring lessons, XP, streaks, rewards, subscriptions, multilingual content and a flexible content-management architecture.",
      technologies: [
        "Flutter",
        "Node.js",
        "PostgreSQL",
        "JWT",
        "REST API"
      ]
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
      technologies: [
        "Java",
        "Kotlin",
        "XML",
        "Firebase",
        "REST API"
      ]
    },
    {
  // image: require("./assets/images/projects/zoon-app.png"),
  image: require("./assets/images/projects/zoon-app.png"),
  projectName: "ZOON Investment & Rewards App",
  projectDesc:
    "A complete Flutter app featuring authentication, investments, wallet transactions, rewards, lottery, leaderboard, Shopify integration, and responsive Figma-based UI.",
  technologies: [
    "Flutter",
    "Dart",
    "Riverpod",
    "Material UI",
    "Figma"
  ],
  
},
    {
      image: require("./assets/images/projects/dictionary.png"),
      projectName: "Dictionary Application",
      projectDesc:
        "An Android dictionary application with API-based meanings, offline caching, word-of-the-day functionality and push notifications.",
      technologies: [
        "Kotlin",
        "MVVM",
        "Retrofit",
        "SQLite",
        "REST API"
      ]
    },
    {
      image: require("./assets/images/projects/habit-tracker.png"),
      projectName: "Habit Tracker",
      projectDesc:
        "A productivity application that allows users to create, update, track and receive reminders for their daily habits.",
      technologies: [
        "Java",
        "Firebase",
        "SQLite",
        "Android Notifications"
      ]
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
      technologies: [
        "Java",
        "XML",
        "Firebase",
        "PostgreSQL",
        "SQLite"
      ]
    },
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
  subtitle: emoji("Sharing technical knowledge and practical development lessons."),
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