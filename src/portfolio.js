/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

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
  username: "Tarun Reddy",
  title: "Hey all, I'm Tarun",
  subTitle: emoji(
    "AI/ML Engineer with 5+ years of combined professional and internship experience designing, developing, and deploying scalable machine learning and generative AI solutions across healthcare, clinical research, and enterprise technology domains."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1_zKC_Tv_1jWh_FEzV7D8TCGcp7zjQ0mo/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/tarunreddyai",
  linkedin: "https://www.linkedin.com/in/tarun-reddy-ai/",
  gmail: "tarunreddythandu@gmail.com",
  //gitlab: "https://gitlab.com/saadpasta",
  //facebook: "https://www.facebook.com/saad.pasta7",
  medium: "https://medium.com/@tarutornado",
  //stackoverflow: "https://stackoverflow.com/users/10422806/saad-pasta",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "",
  skills: [],
  // The skills shown on the site are in src/site/content.js.
  softwareSkills: [],
  display: true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName:
        "Khoury College of Computer Sciences, Northeastern University",
      logo: require("./assets/images/northeasternLogo.png"),
      subHeader: "Master of Science in Artificial Intelligence (GPA 3.96/4)",
      duration: "January 2023 - May 2025",
      desc: "Graduate coursework and research focused on modern AI methods and applications.",
      descBullets: [
        "Courses: Large Language Models, AI for Human Computer Interaction, Deep Learning, Machine Learning, Reinforcement Learning, Natural Language Processing, Algorithms, Programming Design Paradigm",
        "Roles: Head Teaching Assistant for Graduate Level Natural Language Processing"
      ]
    },
    {
      schoolName: "National Institute of Technology",
      logo: require("./assets/images/nitLogo.jpg"),
      subHeader:
        "Bachelor of Technology in Electronics and Communication Engineering (Gold Medalist)",
      duration: "August 2016 - June 2020",
      desc: "Graduated with distinction; leadership roles and active participation in co-curricular activities.",
      descBullets: [
        "Courses: Soft Computing, Robotics, Computer Architecture, Database Management, VLSI Design",
        "Roles: Class Representative, Training and Placement Coordinator, Head of Electronics Club"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "AI / ML Engineer",
      company: "Unlearn.AI",
      date: "Jun 2025 – Present",
      desc: "San Francisco, CA",
      descBullets: [
        "Architected scalable machine learning pipelines for patient digital twin development, integrating longitudinal clinical datasets and generative modeling techniques, improving patient outcome prediction accuracy by 24%.",
        "Optimized deep learning architectures through hyperparameter tuning, feature selection, and distributed training, reducing model training time by 32% and accelerating experimentation cycles for clinical research teams.",
        "Established automated MLOps workflows using MLflow, Docker, AWS, and CI/CD, incorporating agentic AI observability, execution tracing, and production monitoring, reducing model deployment time by 40%.",
        "Engineered generative models for longitudinal patient data simulation, enabling researchers to evaluate 15+ clinical trial scenarios and supporting evidence-based decisions around trial design and resource allocation.",
        "Orchestrated multi-agent deployment and orchestration workflows using LangGraph, advanced prompt engineering, tool calling, and structured outputs, incorporating human-in-the-loop validation and AI guardrails to automate clinical research tasks.",
        "Designed retrieval-augmented generation pipelines incorporating embeddings, semantic search, and Generative AI and Agentic AI evaluation frameworks to assess groundedness, contextual relevance, hallucinations, and response quality.",
        "Implemented modular backend services using Python, FastAPI, Pydantic, and REST APIs, incorporating request validation, exception handling, and reusable inference components to support scalable application integration.",
        "Fine-tuned large language models using SFT and LoRA/QLoRA, exploring RLHF and RLVR techniques to strengthen domain-specific response quality, reasoning capabilities, and alignment with clinical research requirements.",
        "Resolved production inference bottlenecks through model optimization, distributed processing, and resource utilization analysis, reducing inference latency by 35% and infrastructure costs by 18% across clinical workloads."
      ],
      chips: [
        "Python",
        "LangGraph",
        "RAG",
        "LoRA/QLoRA",
        "RLHF",
        "FastAPI",
        "Pydantic",
        "REST APIs",
        "MLflow",
        "Docker",
        "AWS",
        "CI/CD"
      ]
    },
    {
      role: "AI / ML Engineer Intern",
      company: "Iterative Scopes",
      date: "Sep 2024 – Dec 2024",
      desc: "Boston, MA",
      descBullets: [
        "Developed computer vision models using PyTorch, CNNs, and transfer learning for endoscopic image analysis, achieving 94% detection accuracy and supporting automated identification of gastrointestinal abnormalities.",
        "Evaluated medical imaging models across 5,000+ annotated images using precision, recall, F1-score, and intersection over union, identifying prediction inconsistencies and supporting clinical model validation activities.",
        "Automated image preprocessing and augmentation workflows using OpenCV and Python, improving model generalization by 16% and reducing performance inconsistencies across diverse medical imaging conditions and environments.",
        "Documented model evaluation results, prediction inconsistencies, and preprocessing methodologies, supporting reproducible experimentation and collaboration between engineering teams and clinical researchers during medical imaging model development."
      ],
      chips: ["Python", "PyTorch", "OpenCV", "CNN", "Transfer Learning"]
    },
    {
      role: "ML Engineer",
      company: "HyperVerge",
      date: "Sep 2020 – Dec 2022",
      desc: "Bangalore, India",
      descBullets: [
        "Built deep learning models for facial recognition and biometric identity verification using TensorFlow and OpenCV, achieving 98% verification accuracy and strengthening digital customer onboarding reliability.",
        "Formulated liveness detection algorithms incorporating image classification and feature extraction techniques, reducing fraudulent authentication attempts by 27% and strengthening security across enterprise digital identity verification workflows.",
        "Integrated OCR models into automated identity document processing pipelines, achieving 96% text extraction accuracy and reducing manual verification effort by 35% across digital customer onboarding operations.",
        "Enhanced image classification performance through data augmentation, hard example mining, and transfer learning, reducing classification errors by 22% across inconsistent lighting conditions and image quality variations.",
        "Deployed containerized machine learning models through Python-based backend services and REST APIs, supporting 50,000+ daily verification requests while maintaining reliable inference performance and scalable enterprise integration.",
        "Investigated false acceptance and rejection patterns through systematic error analysis and threshold calibration, reducing false rejection rates by 19% and improving legitimate customer onboarding experiences."
      ],
      chips: [
        "Python",
        "TensorFlow",
        "OpenCV",
        "OCR",
        "Transfer Learning",
        "REST APIs"
      ]
    },
    {
      role: "ML Intern",
      company: "Gramener",
      date: "Jul 2019 – Aug 2020",
      desc: "Hyderabad, India",
      descBullets: [
        "Conducted exploratory data analysis on 100,000+ records using Python, Pandas, NumPy, and SQL, identifying data inconsistencies and business trends supporting enterprise analytics and predictive modeling initiatives.",
        "Constructed supervised machine learning models using Scikit-learn, regression, and classification algorithms, improving baseline prediction accuracy by 15% and supporting analytical solution development for business use cases.",
        "Produced 8+ analytical dashboards and visualization reports using Matplotlib, Seaborn, and statistical analysis, improving stakeholder visibility into operational performance and supporting evidence-based business decision-making.",
        "Prepared reusable Python scripts and SQL queries for data cleaning, feature extraction, and dataset validation, supporting consistent data preparation and reproducible machine learning experimentation workflows."
      ],
      chips: [
        "Python",
        "SQL",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Matplotlib",
        "Seaborn"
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
  title: "Big Projects",
  subtitle: "SOME STARTUPS AND COMPANIES THAT I HELPED TO CREATE THEIR TECH",
  projects: [
    {
      image: require("./assets/images/saayaHealthLogo.webp"),
      projectName: "Saayahealth",
      projectDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      footerLink: [
        {
          name: "Visit Website",
          url: "http://saayahealth.com/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/nextuLogo.webp"),
      projectName: "Nextu",
      projectDesc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      footerLink: [
        {
          name: "Visit Website",
          url: "http://nextu.se/"
        }
      ]
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Institute Gold Medal",
      subtitle:
        "National Institute of Technology · B.Tech in Electronics and Communication Engineering",
      image: require("./assets/images/nit-gold-medal-cert.png"),
      imageAlt: "Institute Gold Medal certificate",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/1MPCojvsjOr-sFqEqULGtcFuXrECpxARy/view?usp=sharing"
        }
      ]
    },
    {
      title: "Meta Frontend Development",
      subtitle: "Course certificate · Coursera",
      image: require("./assets/images/meta-intro-to-frontend-coursera-cert.png"),
      imageAlt: "Meta Frontend Development",
      footerLink: [
        {
          name: "Certification",
          url: "https://coursera.org/verify/7L6Q2MHR17PP"
        }
      ]
    },
    {
      title: "Google Firebase Project",
      subtitle: "Project certificate · Coursera",
      image: require("./assets/images/google-firebase-project-coursera-cert.png"),
      imageAlt: "Google Firebase Project",
      footerLink: [
        {
          name: "Certification",
          url: "https://coursera.org/verify/8DOUU07ROE02"
        }
      ]
    },
    {
      title: "AWS Cloud Technical Essentials",
      subtitle: "Course certificate · Coursera",
      image: require("./assets/images/aws-cloud-technical-essentials-coursera-cert.png"),
      imageAlt: "AWS Cloud Technical Essentials",
      footerLink: [
        {
          name: "Certification",
          url: "https://coursera.org/verify/D2Q5DYKK3NB6"
        }
      ]
    },
    {
      title: "Kaggle Machine Learning",
      subtitle: "Course certificate · Kaggle",
      image: require("./assets/images/kaggle-ml-cert.png"),
      imageAlt: "Kaggle Machine Learning",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/1qh3W76pTNDZPlU8J3YRz_k6d6ohDNON4/view?usp=drive_link"
        }
      ]
    },
    {
      title: "Kaggle Data Visualization",
      subtitle: "Course certificate · Kaggle",
      image: require("./assets/images/kaggle-data-viz-cert.png"),
      imageAlt: "Kaggle Data Visualization",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/1e1CWVLMQB8uREiWbHwWqGcASvoKhOVdx/view?usp=sharing"
        }
      ]
    },
    {
      title: "Google Interacting with OS using Python",
      subtitle: "Course certificate · Coursera",
      image: require("./assets/images/google-python-os-coursera-cert.png"),
      imageAlt: "Google Interacting with OS using Python",
      footerLink: [
        {
          name: "Certification",
          url: "https://coursera.org/verify/VX3VD8HUVJ5C"
        }
      ]
    },
    {
      title: "University of Michigan Python Programming",
      subtitle: "Course certificate · Coursera",
      image: require("./assets/images/umich-python-coursera-cert.png"),
      imageAlt: "University of Michigan Python Programming",
      footerLink: [
        {
          name: "Certification",
          url: "https://coursera.org/verify/7RHFJUUJLC4L"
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
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://medium.com/@tarutornado/pytorch-functions-f8ad67c2779b",
      title: "5 cool PyTorch functions that are good to know!",
      description:
        "In the mood to explore some interesting builtin functions in PyTorch? Here, they are..."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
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
  number: "+1-857-228-8973",
  email_address: "tarunreddythandu@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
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
