import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "HASHIR YAMIN",
  title: "Hi all, I'm Hashir",
  subTitle: emoji(
    "A passionate Full Stack Mobile App Developer 🚀 having experience in building Android and Flutter applications, backend systems with Node.js and Django, and AI-powered software solutions."
  ),
  resumeLink:
    "/HashirCv.pdf",
  displayGreeting: true // Set false to hide this section, defaults to true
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
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle:
    "FULL STACK MOBILE APP DEVELOPER WHO BUILDS SCALABLE APPS, BACKENDS, AND AI-POWERED SOLUTIONS",
  skills: [
    emoji(
      "⚡ Develop Cross-plattfrom AI mobile applications with scalable architecture and clean UI"
    ),
    emoji(
      "⚡ Build backend systems using Node.js, Django, PostgreSQL, Firebase and REST APIs"
    ),
    emoji(
      "⚡ Integrate authentication, databases, push notifications, and real-time features into production-ready apps"
    ),
    emoji(
      "⚡ Work with machine learning models and deploy intelligent features into healthcare and productivity applications"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
  {
    skillName: "Java",
    fontAwesomeClassname: "fab fa-java"
  },
  {
    skillName: "Kotlin",
    fontAwesomeClassname: "fas fa-code"
  },
  {
    skillName: "Flutter",
    fontAwesomeClassname: "fas fa-mobile-alt"
  },
  {
    skillName: "Artificial Intelligence",
    fontAwesomeClassname: "fas fa-robot"
  },

  // 🔹 AI Engineer Skills Added Below

  {
    skillName: "Machine Learning",
    fontAwesomeClassname: "fas fa-brain"
  },
  {
    skillName: "Deep Learning",
    fontAwesomeClassname: "fas fa-network-wired"
  },
  
  {
    skillName: "TensorFlow",
    fontAwesomeClassname: "fas fa-project-diagram"
  },
  {
    skillName: "PyTorch",
    fontAwesomeClassname: "fas fa-fire-alt"
  },
  {
    skillName: "Scikit-learn",
    fontAwesomeClassname: "fas fa-cogs"
  },
  
  

  // 🔹 Existing Skills

  {
    skillName: "JavaScript",
    fontAwesomeClassname: "fab fa-js"
  },
  {
    skillName: "Node.js",
    fontAwesomeClassname: "fab fa-node"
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
    fontAwesomeClassname: "fas fa-server"
  },
  {
    skillName: "MongoDB",
    fontAwesomeClassname: "fas fa-leaf"
  },
  {
    skillName: "MySQL",
    fontAwesomeClassname: "fas fa-database"
  },
  {
    skillName: "Git",
    fontAwesomeClassname: "fab fa-git-alt"
  },
  {
    skillName: "Postman",
    fontAwesomeClassname: "fas fa-rocket"
  }
],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Bahria University",
      logo: require("./assets/images/bu.jpg"),
      subHeader: "Bachelor of Science in Computer Science",
      duration: "June 2021 - June 2025",
      desc: "Studied Computer Science with strong focus on mobile application development, backend systems, software engineering, and AI-based application development.",
      descBullets: [
        "Built multiple university and personal projects in Android, Flutter, backend, and machine learning",
        "Completed final year project focused on healthcare predictions and personalized workout plans"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Mobile App Development", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "AI Engineer",
      progressPercentage: "90%"
    },
    {
      Stack: "Backend Development",
      progressPercentage: "85%"
    },
    {
      Stack: "Programming & Problem Solving",
      progressPercentage: "80%"
    },
    
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Mobile Application Developer",
      company: "Essor",
      companylogo: require("./assets/images/favicon.ico"),
      date: "June 2024 September 2025",
      desc: "Developed and deployed scalable cross-platform mobile applications, backend systems, and AI-powered software solutions.",
      descBullets: [
        "Developed scalable cross-platform mobile applications using Flutter, reducing development cycle time by 30% through code reusability and optimized architecture",
        "Designed and deployed a scalable backend using Node.js (Express) and Neon PostgreSQL, ensuring 99% uptime with efficient API design and database optimization",
        "Integrated Firebase services, SQLite, PostgreSQL, MySQL, and Hive for secure data handling and real-time features",
        "Trained and deployed machine learning models on Google Colab using supervised datasets and improved prediction accuracy by 30%"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "SOME OF THE APPLICATIONS AND SYSTEMS I HAVE BUILT",
  projects: [
    
    {
      image: require("./assets/images/duo.webp"),
      projectName: "Duolingo Style Language Learning App",
      projectDesc:
        "Full stack mobile application with Flutter, Node.js, PostgreSQL, JWT authentication, and scalable CMS/content architecture supporting 40+ languages.",
      footerLink: [
        {
          name: "View Project",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/gsin.png"),
      projectName: "GovernorSindhStudentsApp And Faculty",
      projectDesc:
        "Android app for students and faculty with real-time assignment and lecture management using Java, XML, Firebase, PostgreSQL, and SQLite.",
      footerLink: [
        {
          name: "View Project",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/healthIcon.png"),
      projectName: "Sehat App FYP",
      projectDesc:
        "Cross-platform healthcare app built with Flutter, Django, PostgreSQL, and integrated ML models for Diabetes and Hypertension prediction with personalized workout plans.",
      footerLink: [
        {
          name: "View Project",
          url: "#"
        }
      ]
    },
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Certifications, professional growth, and technical learning milestones.",

  achievementsCards: [
    {
      title: "Mobile Application Developer at Essor",
      subtitle:
        "Professional experience certificate and hands-on work in scalable app development, backend systems, and AI integration.",
      image: require("./assets/images/internCertificate.png"),
      imageAlt: "Essor Certificate",
      footerLink: [
        {
          name: "Certification",
          url: ""
        }
      ]
    },
    {
      title: "Artificial Intelligence, Web 3.0, and Metaverse Course",
      subtitle:
        "Completed training focused on emerging technologies including AI concepts, Web 3.0, and the Metaverse.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "AI Course",
      footerLink: [
        {
          name: "Certification",
          url: ""
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "I enjoy learning by building practical applications across mobile, backend, and AI systems.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji("I LOVE TO SHARE MY KNOWLEDGE AND LEARN WITH OTHERS"),

  talks: [],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "TECH, DEVELOPMENT, AND BUILDING USEFUL DIGITAL PRODUCTS",

  // Please Provide with Your Podcast embeded Link
  podcast: [],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+92 3112943102",
  email_address: "hashiryamin@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "hashiryamin", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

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