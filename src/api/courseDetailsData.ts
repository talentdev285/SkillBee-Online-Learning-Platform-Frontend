//courseDetailsData.ts

//Images imported here
import DataEntryImg from "../assets/courses/data-entry.png";
import AiLearningImg from "../assets/courses/ai-learning.png";
import FrontendImg from "../assets/courses/frontend-developer.png";
import ReactMasteryImg from "../assets/courses/react-mastery.png";
import FullStackImg from "../assets/courses/fullstack-with-django.png";

export interface OverviewFeature {
  icon: string;
  text: string;
}

export interface OverviewAction {
  buttonText: string;
  price: string;
}

export interface Highlight {
  icon: string | null;
  label: string;
  value: string;
  _id?: string;
}

export interface FeatureItem {
  icon: string;
  description: string;
}

// 'features' can be an object with items, or a simple array of strings
type FeaturesType =
  | {
      title: string;
      items: FeatureItem[];
    }
  | string[];

export interface Week {
  weekNumber: number;
  title: string;
  description: string;
  videoInfo: {
    recordedVideos: number;
    videoDescription: string;
  };
}

export interface CurriculumModule {
  moduleNumber?: number; // Optional for later courses
  moduleName?: string; // Optional for later courses
  moduleDescription: string;
  module?: string; // Optional for later courses
  liveClasses?: number;
  instructor?: string;
  status?: string;
  weeks?: Week[];
  lessons?: string[];
  _id?: string;
}

export interface Instructor {
  name: string;
  profileImg?: string; // Optional
  image?: string; // Optional
  experience: string;
  bio: string;
  _id?: string;
}

export interface Faq {
  question: string;
  answer: string;
  _id?: string;
}

export interface Instrument {
  description: string;
}

export interface Review {
  _id: string;
  student: string;
  feedback: string;
  rating: number;
}

export interface Tool {
  name: string;
  icon: string;
}
export interface Outcome {
  title: string;
  description: string;
  description2?: string;
}

export interface Schedule {
  _id: string;
  date: string;
  time: string;
  topic: string;
}

export interface Cta {
  title?: string;
  description?: string;
  text?: string;
  buttonText?: string;
  _id?: string;
}

export interface CourseOverviewAction {
  buttonText: string;
  price: string;
}

export interface CourseOverviewFeature {
  icon: string;
  text: string;
}

export interface CourseOverview {
  title: string;
  highlight: string;
  shortNote: string;
  description: string;
  features: CourseOverviewFeature[];
  action: CourseOverviewAction;
  image: string; // Assuming image path for display
}

// This is the accurate "blueprint" for your data.
export interface Course {
  id?: number;
  slug: string;
  courseName: string;
  batch: string;
  imageSrc: string;
  seatsRemaining: number;
  daysRemaining: number;
  overview: {
    title: string;
    highlight: string;
    shortNote: string;
    description: string;
    features: { icon: string; text: string }[];
    action: {
      buttonText: string;
      price: string; // e.g., "৳3,000"
    };
    image: string; // Changed to string
  };
  highlights: Highlight[];
  features: FeaturesType;
  curriculum: CurriculumModule[];
  duration: string;
  classesPerWeek: string;
  level: string;
  bonus: string;
  // The instructor can be a single object or an array of them
  instructor: Instructor | Instructor[];
  projects: string[];
  tools: (Tool | string)[]; // Can be an object or a simple string
  outcomes: Outcome[];
  faqs: Faq[];
  instrument?: Instrument[]; // Optional property
  reviews: Review[];
  cta: Cta[] | Cta; // Can be an array or a single object
  schedule?: Schedule[]; // Optional property
}

export const coursesRawData: Course[] = [
  // Number 1 - Data Entry (Correct and complete as per request)
  {
    id: 1,
    slug: "data-entry",
    duration: "2 Months",
    classesPerWeek: "2 Live Classes per Week",
    level: "Beginner to Advanced",
    bonus: "2+ Projects after each major module",
    courseName: "Master Data Entry: Your Gateway to Remote Jobs",
    batch: "Batch 1",
    imageSrc: DataEntryImg,
    seatsRemaining: 20,
    daysRemaining: 30,
    overview: {
      title: "Learn Data Entry",
      highlight: "Microsoft Word, PowerPoint & Excel (Beginner to Advanced)",
      shortNote:
        "Master essential computer skills that open doors to countless job opportunities.",
      description: `This course is designed for beginners who want to learn data entry and office software from scratch — and advance to professional-level proficiency.

You’ll learn step-by-step how to use Microsoft Word, PowerPoint, and Excel efficiently for real-world tasks, including document creation, presentations, spreadsheets, data analysis, and more.

By the end of this course, you’ll be confident in your ability to handle data entry projects, work in office environments, and excel in administrative roles.`,
      features: [
        {
          icon: "https://img.icons8.com/ios-filled/24/classroom.png",
          text: "9+ Live Classes",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/source-code.png",
          text: "5+ Projects",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/headset.png",
          text: "24 Hour Support",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/video.png",
          text: "30+ Recorded Videos",
        },
      ],
      action: {
        buttonText: "Enroll in a batch",
        price: "৳3,000",
      },
      image: DataEntryImg,
    },

    highlights: [
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/calendar.png",
        label: "Batch starts",
        value: "Sunday 29th June",
      },
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/clock.png",
        label: "Live class",
        value: "9:00 PM - 10:30 PM (Sunday, Wednesday)",
      },
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/rocking-chair.png",
        label: "Seats remaining",
        value: "100",
      },
      {
        icon: null, // no icon here
        label: "Admissions ongoing",
        value: "1st batch",
      },
    ],

    features: {
      title: "Key Skills You’ll Learn",
      items: [
        {
          icon: "https://img.icons8.com/fluency/48/keyboard.png",
          description:
            "Master fast and efficient typing techniques for productivity",
        },
        {
          icon: "https://img.icons8.com/fluency/48/microsoft-excel-2019.png",
          description: "Format and organize Excel data professionally",
        },
        {
          icon: "https://img.icons8.com/fluency/48/pdf-2.png",
          description: "Convert files between PDF and Word without data loss",
        },
        {
          icon: "https://img.icons8.com/fluency/48/flash-on.png",
          description:
            "Use keyboard shortcuts to speed up daily computer tasks",
        },
        {
          icon: "https://img.icons8.com/fluency/48/spell-check.png",
          description: "Enhance typing accuracy through guided practice",
        },
      ],
    },

    curriculum: [
      {
        moduleNumber: 1,
        moduleName:
          "Module 1: Computer & Typing Basics (Optional but Recommended)",
        moduleDescription: "",
        liveClasses: 25,
        instructor: "Mst Murshida K.",
        status: "Taking Class",
        weeks: [
          {
            weekNumber: 1,
            title: "01 Week",
            description: "Introduction to Computers & Operating Systems",
            videoInfo: {
              recordedVideos: 5,
              videoDescription: `
                              • Introduction to Computers & Operating Systems 
                              • File & Folder Management (save, rename, organize)
                              • Keyboard Shortcuts & Typing Speed Improvement
                              • Internet Basics: Email, Google Drive, Cloud Storage
                              👉 Mini Project: Create a folder system for documents and emails for a small office.
                              `,
            },
          },
        ],
      },
      {
        moduleNumber: 2,
        moduleName: "Module 2: Microsoft Word (Beginner → Advanced)",
        moduleDescription: "",
        liveClasses: 20,
        instructor: "Mst Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 2,
            title: "02 Week",
            description: "Beginner Level",
            videoInfo: {
              recordedVideos: 3,
              videoDescription: `
• MS Word interface, ribbons, and basic editing
• Formatting text, paragraphs, and pages
• Inserting tables, pictures, and shapes
`,
            },
          },
          {
            weekNumber: 3,
            title: "03 Week",
            description: "Intermediate Level",
            videoInfo: {
              recordedVideos: 3,
              videoDescription: `
• Page layout, headers, footers, page numbering
• Styles, themes, and templates
• Creating tables of contents, citations, references
`,
            },
          },
          {
            weekNumber: 4,
            title: "04 Week",
            description: "Advanced Level",
            videoInfo: {
              recordedVideos: 3,
              videoDescription: `
• Mail Merge (letters, certificates, envelopes)
• Track changes & collaboration features
• Macros & automation in Word
`,
            },
          },
          {
            weekNumber: 4,
            title: "04 Week",
            description: "👉 Mini Projects:",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Create a professional Resume
• Generate an automated letter using Mail Merge
`,
            },
          },
        ],
      },
      {
        moduleNumber: 3,
        moduleName: "Module 3: Microsoft Excel (Beginner → Advanced)",
        moduleDescription: "",
        liveClasses: 15,
        instructor: "Mst Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 5,
            title: "05 Week",
            description: "Beginner Level",
            videoInfo: {
              recordedVideos: 3,
              videoDescription: `
• Excel interface, data entry, formatting
• Basic formulas (SUM, AVERAGE, COUNT)
• Sorting, filtering, conditional formatting
`,
            },
          },
          {
            weekNumber: 6,
            title: "06 Week",
            description: "Intermediate Level",
            videoInfo: {
              recordedVideos: 3,
              videoDescription: `
• Advanced formulas (IF, VLOOKUP, HLOOKUP, INDEX-MATCH)
• Data validation & drop-down lists
• Charts & graphs for reporting
`,
            },
          },
          {
            weekNumber: 7,
            title: "07 Week",
            description: "Advanced Level",
            videoInfo: {
              recordedVideos: 4,
              videoDescription: `
• Pivot Tables & Pivot Charts
• What-If Analysis (Goal Seek, Scenario Manager)
• Macros & Intro to VBA automation
• Power Query basics (data cleaning)
`,
            },
          },
          {
            weekNumber: 7,
            title: "07 Week",
            description: "👉 Mini Projects:",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Employee salary sheet with tax calculation
• Sales dashboard with Pivot Tables & charts
`,
            },
          },
        ],
      },
      {
        moduleNumber: 4,
        moduleName: "Module 4: Microsoft PowerPoint (Beginner → Advanced)",
        moduleDescription: "",
        liveClasses: 18,
        instructor: "Mst Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 8,
            title: "08 Week",
            description: "Beginner Level",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• PowerPoint interface, slide basics, themes
• Text formatting, images, SmartArt
`,
            },
          },
          {
            weekNumber: 8,
            title: "08 Week",
            description: "Intermediate Level",
            videoInfo: {
              recordedVideos: 3,
              videoDescription: `
• Transitions & animations
• Inserting charts, tables, multimedia
• Using slide master for consistent design
`,
            },
          },
          {
            weekNumber: 8,
            title: "08 Week",
            description: "Advanced Level",
            videoInfo: {
              recordedVideos: 3,
              videoDescription: `
• Professional slide design tips
• Infographics & interactive presentations
• Exporting slides as PDF & video
`,
            },
          },
          {
            weekNumber: 8,
            title: "08 Week",
            description: "👉 Mini Projects:",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Create a Business Pitch Deck
• Educational Presentation with animations
`,
            },
          },
        ],
      },
      {
        moduleNumber: 5,
        moduleName: "Module 5: Data Entry & Professional Workflow",
        moduleDescription: "",
        liveClasses: 12,
        instructor: "Mst Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 9,
            title: "09 Week",
            description: "Professional Workflow",
            videoInfo: {
              recordedVideos: 6,
              videoDescription: `
• Introduction to Data Entry jobs (offline & online)
• Speed & accuracy techniques (typing practice drills)
• Working with large datasets in Excel & Google Sheets
• Copy-paste tasks, form filling, survey data entry
• Freelancing basics: How to get Data Entry/MS Office jobs on Upwork, Fiverr, Freelancer
• Professionalism: Time management, accuracy, and client communication
`,
            },
          },
          {
            weekNumber: 9,
            title: "09 Week",
            description: "👉 Mini Projects:",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Complete a real-world freelance data entry project simulation
• Create a client invoice & report using Word + Excel + PowerPoint
`,
            },
          },
        ],
      },
    ],
    instructor: [
      {
        name: "Murshida K.",
        profileImg:
          "https://media.licdn.com/dms/image/v2/D5622AQGjh9ZTN160mA/feedshare-shrink_2048_1536/B56ZmomvzmHQAw-/0/1759470354561?e=1762387200&v=beta&t=UlA8usygrBqaW9xGfaNXhfWvD7p4fXtD4U9rMfdlKg8",
        experience: "6+ years in Web Development",
        bio: "Murshida is an expert in data process optimization and has trained corporate teams on improving data accuracy.",
      },
    ],
    projects: [
      "Bank Ledger Typing Project",
      "Sales Record Entry",
      "Survey Data Input",
      "Customer Database Management",
      "Inventory Tracking Sheet",
      "PDF to Excel Data Conversion",
    ],
    tools: [
      {
        name: "Microsoft Word",
        icon: "https://www.svgrepo.com/show/443248/brand-microsoft-word.svg",
      },
      {
        name: "Microsoft Excel",
        icon: "https://www.svgrepo.com/show/79506/excel-file.svg",
      },
      {
        name: "Microsoft PowerPoint",
        icon: "https://www.svgrepo.com/show/473724/microsoftpowerpoint.svg",
      },
      {
        name: "Microsoft Teams",
        icon: "https://www.svgrepo.com/show/447119/teams-fill.svg",
      },
      {
        name: "Google Sheet",
        icon: "https://www.svgrepo.com/show/86166/sheet-and-pencil.svg",
      },
      {
        name: "Google Docs",
        icon: "https://www.svgrepo.com/show/509088/docs.svg",
      },
      {
        name: "Internet Browsing",
        icon: "https://www.svgrepo.com/show/495152/chrome.svg",
      },
    ],
    outcomes: [
      {
        title: "Document Creation and Formatting (MS Word)",
        description: "Writing and editing essays, reports, and letters",
        description2:
          "Using styles, headings, tables, and images for professional formatting",
      },
      {
        title: "Data Organization and Analysis (MS Excel)",
        description: "Creating spreadsheets for budgeting or research ",
        description2: "Using formulas, functions, and charts to analyze data",
      },
      {
        title: "Presentations and Communication (MS PowerPoint)",
        description: "Designing visually appealing slides ",
        description2:
          "Presenting ideas clearly with text, images, and animations",
      },
      {
        title: "Email and Calendar Management (MS Outlook)",
        description: "Sending professional emails",
        description2: "Managing time and deadlines using the calendar",
      },
      {
        title: "Teamwork and Collaboration (MS Teams/OneDrive)",
        description: "Sharing documents",
        description2: "Collaborating in real-time with classmates and teachers",
      },
      {
        title: "Professional and Academic Readiness",
        description: "Developing computer literacy",
        description2:
          "Gaining skills needed for school projects, internships, and future jobs",
      },
    ],
    faqs: [
      {
        question: "Can I download the videos?",
        answer: "Yes, you can download videos on the SkillBee app.",
      },
      {
        question: "Can I join using my mobile?",
        answer:
          "You can join live classes using your mobile but you cannot practice.",
      },
      {
        question: "Will I have lifetime access to the videos?",
        answer: "Yes, you get lifetime access to the videos and resources.",
      },
      {
        question: "Where will the live classes be held?",
        answer:
          "You can join the live class with a single click from the SkillBee platform.",
      },
      {
        question: "How will the assessment be done?",
        answer:
          "There will be one quiz each week and there will be assignments and quizzes during exam week.",
      },
      {
        question: "How will I pay from outside the country?",
        answer:
          "You can pay with a credit or debit card through Ustad's international payment gateway (Stripe).",
      },
      {
        question: "Will there be recordings of the live classes?",
        answer:
          "Yes, you will get lifetime access to the live class recordings.",
      },
      {
        question:
          "Where can I get support if I encounter any problems while practicing?",
        answer:
          "For any problems, you can get support from skilled subject matter experts by sharing your screen during the two-day support class.",
      },
    ],
    instrument: [
      { description: "Minimum 4 GB RAM" },
      {
        description:
          "Desktop or laptop with 64-bit processor and good internet connection",
      },
      { description: "A willingness to stick with it" },
    ],

    reviews: [
      {
        _id: "r1",
        student: "Fatima",
        feedback: "Clear teaching and lots of practice sessions. Loved it!",
        rating: 4.5,
      },
      {
        _id: "r2",
        student: "Rahul",
        feedback:
          "Great for entry-level jobs. More practice files would be helpful.",
        rating: 5,
      },
    ],
    cta: [
      {
        title: "Master MS Word, Excel, PowerPoint (beginner → advanced)",
      },
      {
        title: "Build real projects (resume, dashboards, presentations)",
      },
      {
        title: "Data Entry speed & accuracy improvement",
      },
      {
        title: "Freelance & job-ready skills",
      },
      {
        title: "Certificate of Completion",
      },
    ],
  },

  // Number 2 - AI Learning
  {
    id: 2,
    slug: "ai-learning",
    duration: "6 Months",
    classesPerWeek: "2 Live Classes per Week",
    level: "Beginner to Advanced",
    bonus: "2+ Projects after each major module",
    courseName: "Master AI in 30 Days — No Coding Required",
    batch: "Batch 1",
    imageSrc: AiLearningImg,
    seatsRemaining: 20,
    daysRemaining: 30,
    overview: {
      title: "Master AI for Everyday Productivity",
      highlight: "ChatGPT, Gemini AI etc",
      shortNote:
        "Unlock the power of Artificial Intelligence to transform the way you work, create, and solve problems.",
      description: `This hands-on course teaches you how to integrate AI tools and techniques into your daily routine — from automating repetitive tasks to generating creative ideas, improving efficiency, and making smarter decisions.

Whether you’re a professional, student, freelancer, or entrepreneur, you’ll gain practical skills to harness AI for productivity, creativity, and innovation — without needing to be a technical expert.

By the end of this course, you’ll confidently use AI to streamline workflows, boost creativity, and master productivity like never before.`,
      features: [
        {
          icon: "https://img.icons8.com/ios-filled/24/classroom.png",
          text: "15+ Live Classes",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/source-code.png",
          text: "5+ AI Projects",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/headset.png",
          text: "24/7 AI-Bot & Human Support",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/video.png",
          text: "20+ Recorded Videos",
        },
      ],
      action: {
        buttonText: "Enroll in Batch 2",
        price: "৳5,000",
      },
      image: AiLearningImg,
    },
    highlights: [
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/calendar.png",
        label: "Batch starts",
        value: "Monday 15th July",
      },
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/clock.png",
        label: "Live class",
        value: "8:00 PM - 9:30 PM (Monday, Thursday)",
      },
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/rocking-chair.png",
        label: "Seats remaining",
        value: "45",
      },
      {
        icon: null,
        label: "Admissions ongoing",
        value: "1st batch",
      },
    ],
    features: {
      title: "Key AI Skills You'll Master",
      items: [
        {
          icon: "https://img.icons8.com/fluency/48/light-on.png",
          description:
            "Craft perfect prompts to get exactly what you want from AI models.",
        },
        {
          icon: "https://img.icons8.com/fluency/48/image.png",
          description:
            "Create stunning, photorealistic, and artistic images from text.",
        },
        {
          icon: "https://img.icons8.com/fluency/48/robot.png",
          description:
            "Automate repetitive tasks like writing emails and summarizing documents.",
        },
        {
          icon: "https://img.icons8.com/fluency/48/presentation.png",
          description:
            "Generate complete presentations and reports in minutes.",
        },
        {
          icon: "https://img.icons8.com/fluency/48/scales.png",
          description:
            "Understand the ethical implications and best practices of using AI.",
        },
      ],
    },
    curriculum: [
      {
        moduleNumber: 1,
        moduleName: "Week 1 – Introduction to AI in Daily Life",
        moduleDescription: "",
        liveClasses: 10,
        instructor: "Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 1,
            title: "Class 1",
            description:
              "Goal: Build curiosity and get students started using AI confidently",
            videoInfo: {
              recordedVideos: 4,
              videoDescription: `
• What is AI & Why It Matters
• Simple explanation of AI
• Where AI is used daily (maps, shopping, Netflix, etc.)
• Future of AI in jobs
`,
            },
          },
          {
            weekNumber: 1,
            title: "Class 2",
            description: "Getting Started with AI Tools",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Setting up ChatGPT / Gemini / Copilot accounts
• Navigating interfaces & basic prompts
`,
            },
          },
          {
            weekNumber: 1,
            title: "Class 3",
            description: "First Practical Uses",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Using AI for to-do lists, reminders, and personal tasks
• Assignment: Use AI to generate a grocery list + weekly routine.
`,
            },
          },
        ],
      },
      {
        moduleNumber: 2,
        moduleName: "Week 2 – AI for Personal Productivity",
        moduleDescription: "",
        weeks: [
          {
            weekNumber: 2,
            title: "Class 4",
            description: "Learn to save time in everyday tasks.",
            videoInfo: {
              recordedVideos: 4,
              videoDescription: `
• AI for Writing & Editing
• Drafting emails, essays, blogs
• AI as grammar checker & rewriter
• Activity: Write a formal email using AI.
`,
            },
          },
          {
            weekNumber: 2,
            title: "Class 5",
            description: "AI for Translation & Summarization",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Translate between languages
• Summarize books, articles, YouTube videos
`,
            },
          },
          {
            weekNumber: 2,
            title: "Class 6",
            description: "AI as Personal Assistant",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Using Notion AI, Bard, Copilot
• Scheduling, notes, reminders
`,
            },
          },
        ],
      },
      {
        moduleNumber: 3,
        moduleName: "Week 3 – AI for Work & Office Use",
        moduleDescription: "",
        liveClasses: 30,
        weeks: [
          {
            weekNumber: 3,
            title: "Class 7",
            description: "Goal: Use AI in professional/business tasks.",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `• Generate formulas, clean data, create reports`,
            },
          },
          {
            weekNumber: 3,
            title: "Class 8",
            description: "AI for Presentations",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `• Canva AI, Gamma.app, PowerPoint AI features`,
            },
          },
          {
            weekNumber: 3,
            title: "Class 9",
            description: "AI for Professional Documents",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `• CV, cover letters, professional emails`,
            },
          },
        ],
      },
      {
        moduleNumber: 4,
        moduleName: "Week 4 – AI for Creative Use",
        moduleDescription: "",
        liveClasses: 15,
        weeks: [
          {
            weekNumber: 4,
            title: "Class 10",
            description: "Goal: Learn how AI can create media content",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `
• DALL·E, Canva AI, Leonardo
`,
            },
          },
          {
            weekNumber: 4,
            title: "Class 11",
            description: "AI Video Creation",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `
• Runway, Pika Labs, HeyGen`,
            },
          },
          {
            weekNumber: 4,
            title: "Class 12",
            description: "AI Music & Voice",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `
• ElevenLabs, Suno AI`,
            },
          },
        ],
      },
      {
        moduleNumber: 5,
        moduleName: "Week 5 – AI for Students & Learning",
        moduleDescription: "",
        liveClasses: 5,
        weeks: [
          {
            weekNumber: 5,
            title: "Class 13",
            description: "Goal: Learn to use AI as a personal tutor",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Explaining difficult topics
• Generating practice quizzes
• Activity: Use AI to explain a math/science problem step by step.
`,
            },
          },
          {
            weekNumber: 5,
            title: "Class 14",
            description: "Goal: AI for Coding Help",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• GitHub Copilot, ChatGPT coding prompts
• Activity: Ask AI to build a small JavaScript/Python program.
`,
            },
          },
          {
            weekNumber: 5,
            title: "Class 15",
            description: "Goal: AI for Exam Prep",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Summarizing textbooks into flashcards
• Generating practice questions
• Assignment: Create a flashcard set with AI for your next exam.
`,
            },
          },
        ],
      },
      {
        moduleNumber: 6,
        moduleName: "Week 6 – AI for Business & Freelancing",
        moduleDescription: "",
        liveClasses: 5,
        weeks: [
          {
            weekNumber: 6,
            title: "Class 16",
            description:
              "Goal: Show how AI can make money and support businesses.",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `
• Marketing, customer support, data insights
• Activity: Generate a business slogan & ad copy.
`,
            },
          },
          {
            weekNumber: 6,
            title: "Class 17",
            description: "Goal: AI in Digital Marketing",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `
• SEO, blog posts, ad designs
• Activity: Create a content calendar using AI.`,
            },
          },
          {
            weekNumber: 6,
            title: "Class 18",
            description: "Goal: Freelancing with AI",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `
• Writing, design, coding, admin work
• Assignment: Create a Fiverr/Upwork profile description with AI.
`,
            },
          },
        ],
      },
      {
        moduleNumber: 7,
        moduleName: "Week 7 – Future of AI + Final Project",
        moduleDescription: "",
        liveClasses: 5,
        weeks: [
          {
            weekNumber: 7,
            title: "Class 19",
            description:
              "Goal: Prepare students for real-world AI use & showcase their skills",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Opportunities & risks of AI
• Ethics & responsible use
`,
            },
          },
          {
            weekNumber: 7,
            title: "Class 20",
            description: "Goal: Project Development Workshop",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Students work on their final projects with teacher guidance.
• Project choices:
   – AI Business Pitch
   – AI Personal Portfolio (CV + AI samples)
   – AI Automation Workflow
`,
            },
          },
        ],
      },
    ],
    instructor: [
      {
        name: "Murshida K.",
        profileImg:
          "https://media.licdn.com/dms/image/v2/D5622AQGjh9ZTN160mA/feedshare-shrink_2048_1536/B56ZmomvzmHQAw-/0/1759470354561?e=1762387200&v=beta&t=UlA8usygrBqaW9xGfaNXhfWvD7p4fXtD4U9rMfdlKg8",
        experience: "6+ years in Web Development",
        bio: "Murshida is an expert in data process optimization and has trained corporate teams on improving data accuracy.",
      },
    ],
    projects: [
      "AI-Generated Blog Post Series",
      "Marketing Campaign using Midjourney",
      "Automated Customer Support Responder",
      "AI-Powered Presentation for a Startup",
      "Create a Children's Storybook with AI Text and Images",
    ],
    tools: [
      {
        name: "ChatGPT (4.0)",
        icon: "https://www.svgrepo.com/show/486520/ai.svg",
      },
      {
        name: "Google Gemini",
        icon: "https://www.svgrepo.com/show/486520/ai.svg",
      },
      {
        name: "Canva AI",
        icon: "https://www.svgrepo.com/show/341669/canva.svg",
      },
    ],
    outcomes: [
      {
        title: "Generate High-Quality Written Content",
        description:
          "Write articles, emails, and social media posts in seconds.",
        description2:
          "Improve your writing with AI-powered suggestions and editing.",
      },
      {
        title: "Create Unique Images and Artwork",
        description: "Design logos, presentations, and marketing materials.",
        description2:
          "Bring your creative ideas to life without any artistic skill.",
      },
      {
        title: "Automate Repetitive Business Tasks",
        description: "Summarize long documents and meetings instantly.",
        description2: "Streamline your workflow for maximum productivity.",
      },
      {
        title: "Enhance Your Problem-Solving Skills",
        description:
          "Brainstorm ideas and analyze problems with an AI partner.",
        description2: "Approach challenges from new and innovative angles.",
      },
    ],
    faqs: [
      {
        question: "Do I need a powerful computer for this course?",
        answer:
          "No, most AI tools are cloud-based. A standard computer with a modern web browser and a reliable internet connection is all you need.",
      },
      {
        question: "Is this course for coders or non-coders?",
        answer:
          "This course is designed for everyone, especially non-coders. We focus on using existing AI tools, not building them from scratch.",
      },
      {
        question: "Will I need to pay for the AI tools?",
        answer:
          "Many tools like ChatGPT and Google Gemini have excellent free versions. For Midjourney, a paid subscription is required for full access, and we will guide you on the best plan to choose.",
      },
      {
        question: "How is this different from just watching YouTube videos?",
        answer:
          "This is a structured, project-based learning path with live instruction, personalized feedback, and a community. You'll learn not just 'how' but 'why' and build a portfolio to prove your skills.",
      },
    ],
    instrument: [
      {
        description:
          "A computer with a modern web browser (Chrome, Firefox, etc.)",
      },
      { description: "Reliable internet connection" },
      { description: "A curious mind and a willingness to experiment!" },
    ],
    reviews: [
      {
        _id: "r3",
        student: "Ayesha",
        feedback:
          "The prompt engineering lessons were a game-changer! I'm so much more productive now.",
        rating: 5,
      },
      {
        _id: "r4",
        student: "Brian",
        feedback:
          "Finally understood how to use Midjourney properly. The instructor was amazing. Highly recommended.",
        rating: 4.8,
      },
    ],
    cta: [
      {
        title: "Boost Your Productivity by 10x",
        description: "Automate tedious tasks and focus on what truly matters.",
      },
      {
        title: "Unleash Your Creativity",
        description:
          "Create stunning visuals and compelling stories without technical barriers.",
      },
      {
        title: "Future-Proof Your Career",
        description:
          "AI is not replacing people, but people who use AI will replace those who don't. Stay ahead.",
      },
      {
        title: "No Coding Required",
        description:
          "Leverage the most powerful technology of our time without writing a single line of code.",
      },
      {
        title: "Live Expert Guidance",
        description:
          "Get your questions answered in real-time by industry experts.",
      },
      {
        title: "Build a Practical Portfolio",
        description:
          "Complete hands-on projects that demonstrate your AI proficiency to employers.",
      },
    ],
  },

  // Number 3 - Frontend Development
  {
    id: 3,
    slug: "frontend-development",
    duration: "6 Months",
    classesPerWeek: "2 Live Classes per Week",
    level: "Beginner to Advanced",
    bonus: "2+ Projects after each major module",
    courseName: "Frontend Mastery: From Zero to Pro Developer in 6 Months",
    batch: "Batch 3",
    imageSrc: FrontendImg,
    seatsRemaining: 20,
    daysRemaining: 30,
    overview: {
      title: "Frontend Mastery: From Zero to Pro Developer in 6 Months",
      highlight: "HTML, CSS, Tailwind CSS, JavaScript, React.js, and Next.js",
      shortNote:
        "This 6-month Frontend Development Mastery Course is designed for absolute beginners who want to become professional frontend developers.",
      description: `You’ll start from HTML & CSS fundamentals, move through responsive and modern UI design with Tailwind CSS, master JavaScript for interactivity, and then dive deep into ReactJS and NextJS for creating advanced, production-ready web apps.
Each week, you’ll join 2 live classes, with hands-on lessons and real-world projects to help you build a professional portfolio.`,
      features: [
        {
          icon: "https://img.icons8.com/ios-filled/24/classroom.png",
          text: "30+ Live Classes",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/source-code.png",
          text: "10+ Real-World Projects",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/headset.png",
          text: "Dedicated Mentor Support",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/video.png",
          text: "100+ Recorded Videos",
        },
      ],
      action: {
        buttonText: "Enroll in Batch 1",
        price: "৳10,000",
      },
      image: FrontendImg,
    },
    highlights: [
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/calendar.png",
        label: "Batch starts",
        value: "25th November",
      },
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/clock.png",
        label: "Live class",
        value: "9:00 PM - 11:00 PM (Saturday, Tuesday)",
      },
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/rocking-chair.png",
        label: "Seats remaining",
        value: "100",
      },
      {
        icon: null,
        label: "Admissions ongoing",
        value: "1st batch",
      },
    ],
    features: {
      title: "Core Skills You'll Acquire",
      items: [
        {
          icon: "https://www.svgrepo.com/show/112434/responsive-design-for-modern-monitors.svg",
          description: "Build responsive, modern websites from scratch",
        },
        {
          icon: "https://www.svgrepo.com/show/354113/nextjs-icon.svg",
          description:
            "Develop professional-level web apps using React and Next.js",
        },
        {
          icon: "https://www.svgrepo.com/show/493285/online-seminar.svg",
          description: "Deploy and maintain their projects online",
        },
        {
          icon: "https://www.svgrepo.com/show/234201/portfolio-bag.svg",
          description:
            "Showcase multiple real-world projects in their portfolio",
        },
        {
          icon: "https://www.svgrepo.com/show/355190/reactjs.svg",
          description:
            "Apply confidently for Frontend Developer jobs or freelance projects",
        },
      ],
    },
    curriculum: [
      {
        moduleNumber: 1,
        moduleName:
          "Module 1: HTML5 Foundations — The Building Blocks of the Web",
        moduleDescription:
          "Goal: Learn to structure websites professionally using semantic HTML",
        liveClasses: 10,
        instructor: "Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 1,
            title: "Class 1",
            description: "Introduction to Web & HTML Basics",
            videoInfo: {
              recordedVideos: 3,
              videoDescription: `
• What is web development?
• Understanding browsers and how the web works
• Basic HTML structure (head, body, tags, attributes)
`,
            },
          },
          {
            weekNumber: 1,
            title: "Class 2",
            description: "Semantic HTML & Layout Techniques",
            videoInfo: {
              recordedVideos: 3,
              videoDescription: `
• Semantic tags (header, nav, section, article, footer)
• Lists, tables, and forms
• Accessibility and SEO basics
`,
            },
          },
        ],
      },
      {
        moduleNumber: 2,
        moduleName: "Module 2: CSS3 & Modern Styling",
        moduleDescription:
          "Goal: Learn to style beautiful, responsive layouts.",
        liveClasses: 20,
        instructor: "Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 3,
            title: "Class 3",
            description: "CSS Fundamentals & Selectors",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Colors, fonts, units, box model
• CSS specificity and cascade
`,
            },
          },
          {
            weekNumber: 3,
            title: "Class 4",
            description: "Flexbox & Grid Layout Mastery",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Creating responsive designs using Flexbox
• Advanced layouts using CSS Grid
`,
            },
          },
          {
            weekNumber: 3,
            title: "Class 5",
            description: "Animations, Transitions, and Responsive Design",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Media queries and breakpoints
• CSS animations, hover effects
`,
            },
          },
          {
            weekNumber: 3,
            title: "Class 6",
            description: "Mini Project",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `Landing Page for a Product” — design and style a fully responsive product page`,
            },
          },
        ],
      },
      {
        moduleNumber: 3,
        moduleName: "Module 3: Tailwind CSS — Modern Utility-First Styling",
        moduleDescription:
          "Goal: Design professional interfaces quickly using Tailwind CSS.",
        liveClasses: 30,
        instructor: "Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 6,
            title: "Class 7",
            description: "Getting Started with Tailwind",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Setup and configuration
• Understanding utility classes
`,
            },
          },
          {
            weekNumber: 6,
            title: "Class 8",
            description: "Building Components with Tailwind",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Buttons, forms, cards, navigation bars
• Dark mode and responsive utilities
`,
            },
          },
          {
            weekNumber: 6,
            title: "Class 9",
            description: "Mini Project",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `Modern Portfolio Template” — build a portfolio layout with Tailwind CSS`,
            },
          },
        ],
      },
      {
        moduleNumber: 4,
        moduleName: "Module 4: JavaScript Mastery — Logic Behind the Web",
        moduleDescription:
          "Goal: Build interactive and dynamic web pages using JavaScript",
        liveClasses: 15,
        instructor: "Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 10,
            title: "Class 10",
            description: "JavaScript Basics & Syntax",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Variables, data types, operators
• Loops, conditionals, and functions
`,
            },
          },
          {
            weekNumber: 10,
            title: "Class 11",
            description: "DOM Manipulation & Events",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Selecting and updating elements dynamically
• Handling user input and events
`,
            },
          },
          {
            weekNumber: 10,
            title: "Class 12",
            description: "ES6+ Features & API Integration",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Arrow functions, template literals, modules
• Fetch API, async/await
`,
            },
          },
          {
            weekNumber: 10,
            title: "Class 13",
            description: "2 Projects",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `
• Interactive To-Do App
• Weather App using API
`,
            },
          },
        ],
      },
      {
        moduleNumber: 5,
        moduleName: "Module 5: ReactJS — Modern Frontend Framework",
        moduleDescription:
          "Goal: Build scalable, component-based applications using React",
        liveClasses: 5,
        instructor: "Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 12,
            title: "Class 14",
            description: "React Fundamentals",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• JSX, components, props, and state
• Conditional rendering and lists
`,
            },
          },
          {
            weekNumber: 12,
            title: "Class 15",
            description: "Hooks & State Management",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• useState, useEffect, useContext
• Component lifecycle and API integration
`,
            },
          },
          {
            weekNumber: 12,
            title: "Class 16",
            description: "Routing and Component Styling",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• React Router for navigation
• Styling using CSS Modules / Tailwind
`,
            },
          },
          {
            weekNumber: 12,
            title: "Class 17",
            description: "2 Projects",
            videoInfo: {
              recordedVideos: 1,
              videoDescription: `
• React Notes App
• React Movie Search App (API-based)
`,
            },
          },
        ],
      },
      {
        moduleNumber: 6,
        moduleName: "Module 6: NextJS — Advanced Frontend Framework",
        moduleDescription:
          "Goal: Build production-level, SEO-optimized, full-featured apps",
        liveClasses: 5,
        instructor: "Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 13,
            title: "Class 18",
            description: "Getting Started with Next.js",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Pages, file-based routing, and SSR
• Layout and static generation
`,
            },
          },
          {
            weekNumber: 13,
            title: "Class 19",
            description: "Data Fetching and API Routes",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• getStaticProps, getServerSideProps
• Creating APIs inside Next.js
`,
            },
          },
          {
            weekNumber: 13,
            title: "Class 20",
            description: "Authentication, Middleware & Deployment",
            videoInfo: {
              recordedVideos: 3,
              videoDescription: `
• Protecting routes
• Integrating backend APIs
• Deploying with Vercel
`,
            },
          },
          {
            weekNumber: 13,
            title: "Class 21",
            description: "2 Projects",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Next.js Blog App
• Next.js E-commerce Frontend`,
            },
          },
        ],
      },
      {
        moduleNumber: 6,
        moduleName: "Module 7: Hosting & Deployment",
        moduleDescription:
          "Goal: Learn to deploy your website or web app live.",
        liveClasses: 5,
        instructor: "Murshida K.",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 13,
            title: "Class 22",
            description: "Hosting & Deployment Fundamentals",
            videoInfo: {
              recordedVideos: 2,
              videoDescription: `
• Using GitHub, Netlify, and Vercel
• Environment variables & optimization tips
`,
            },
          },
        ],
      },
    ],
    instructor: [
      {
        name: "Murshida K.",
        profileImg:
          "https://media.licdn.com/dms/image/v2/D5622AQGjh9ZTN160mA/feedshare-shrink_2048_1536/B56ZmomvzmHQAw-/0/1759470354561?e=1762387200&v=beta&t=UlA8usygrBqaW9xGfaNXhfWvD7p4fXtD4U9rMfdlKg8",
        experience: "6+ years in Web Development",
        bio: "Murshida is an expert in data process optimization and has trained corporate teams on improving data accuracy.",
      },
    ],
    projects: [
      "Personal Portfolio Website",
      "E-commerce Product Page",
      "Weather App with a Public API",
      "A clone of a popular website's homepage",
      "Interactive Quiz Application",
      "To-Do List App with Local Storage",
    ],
    tools: [
      {
        name: "VS Code",
        icon: "https://www.svgrepo.com/show/424927/vs-code-logo-microsoft.svg",
      },
      {
        name: "HTML5",
        icon: "https://www.svgrepo.com/show/508837/html5-01.svg",
      },
      {
        name: "CSS3",
        icon: "https://www.svgrepo.com/show/508795/css3-02.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://www.svgrepo.com/show/333609/tailwind-css.svg",
      },

      {
        name: "JavaScript",
        icon: "https://www.svgrepo.com/show/508924/js02.svg",
      },
      {
        name: "React",
        icon: "https://www.svgrepo.com/show/503536/react.svg",
      },
      {
        name: "Next.js",
        icon: "https://www.svgrepo.com/show/354113/nextjs-icon.svg",
      },
      {
        name: "Redux",
        icon: "https://www.svgrepo.com/show/394395/redux.svg",
      },
      {
        name: "Responsiveness",
        icon: "https://www.svgrepo.com/show/112434/responsive-design-for-modern-monitors.svg",
      },
      {
        name: "GitHub",
        icon: "https://www.svgrepo.com/show/507321/github.svg",
      },
    ],
    outcomes: [
      {
        title: "Build & Deploy Modern Websites",
        description:
          "Create beautiful, fast, and mobile-friendly websites from scratch.",
        description2: "Host your projects online for the world to see.",
      },
      {
        title: "Write Clean, Efficient JavaScript",
        description: "Add complex interactivity and features to web pages.",
        description2:
          "Understand core programming concepts applicable to any language.",
      },
      {
        title: "Become Job-Ready",
        description:
          "Develop a strong portfolio and the skills needed to land a junior frontend developer role.",
        description2:
          "Master the workflow used in professional tech companies.",
      },
      {
        title: "Collaborate Effectively",
        description:
          "Use Git and GitHub to manage code and work in a team environment.",
        description2: "Learn how to read and understand existing codebases.",
      },
    ],
    faqs: [
      {
        question: "Do I need any prior experience?",
        answer:
          "No! This course is designed for absolute beginners. We start from the very beginning with 'What is HTML?'. All you need is a computer and a desire to learn.",
      },
      {
        question: "Do I need a Mac for this course?",
        answer:
          "No, web development can be done on any operating system: Windows, macOS, or Linux. We will guide you on setting up your environment on any of them.",
      },
      {
        question: "How much time should I dedicate per week?",
        answer:
          "We recommend dedicating at least 10-15 hours per week, including live classes and practice, to get the most out of the course.",
      },
      {
        question: "Will I get a certificate?",
        answer:
          "Yes, upon successful completion of all modules and the final project, you will receive a verifiable certificate of completion.",
      },
    ],
    instrument: [
      {
        description: "A computer (laptop or desktop) made in the last 5 years",
      },
      { description: "Minimum 8 GB RAM" },
      { description: "A consistent internet connection" },
    ],
    reviews: [
      {
        _id: "r5",
        student: "Priya",
        feedback:
          "The best frontend course I've taken. The instructors explain complex topics like Flexbox and JS Promises very clearly.",
        rating: 5,
      },
      {
        _id: "r6",
        student: "Michael",
        feedback:
          "From knowing nothing to building my own portfolio website. The journey was amazing and the support was top-notch.",
        rating: 4.9,
      },
    ],
    cta: [
      {
        title: "Build Your Dream Portfolio",
        description:
          "Create impressive projects to showcase to potential employers.",
      },
      {
        title: "Join a Vibrant Community",
        description:
          "Learn and grow with fellow students and mentors in our dedicated community.",
      },
      {
        title: "Land Your First Tech Job",
        description:
          "We provide career guidance and interview preparation support to help you get hired.",
      },
      {
        title: "Learn by Doing",
        description:
          "This is not a theoretical course. You will be writing code and building projects from week one.",
      },
      {
        title: "Lifetime Access to Resources",
        description:
          "Get lifetime access to all course videos, materials, and future updates.",
      },
    ],
  },

  // Number 4 - React Mastery
  {
    id: 4,
    slug: "react-mastery",
    duration: "6 Months",
    classesPerWeek: "2 Live Classes per Week",
    level: "Beginner to Advanced",
    bonus: "2+ Projects after each major module",
    courseName: "React Master Course",
    batch: "Batch 4",
    imageSrc: ReactMasteryImg,
    seatsRemaining: 20,
    daysRemaining: 30,
    overview: {
      title: "Master React and Build Modern Web Apps",
      highlight: "React, Hooks, Redux, Next.js, TypeScript",
      shortNote:
        "Level up your frontend skills with Batch 4, starting August 1st. Prerequisite: Strong JavaScript knowledge.",
      description:
        "Dive deep into the most popular JavaScript library for building user interfaces. This advanced course takes you beyond the basics to master state management with Redux, server-side rendering with Next.js, and build complex, scalable, type-safe applications with TypeScript.",
      features: [
        {
          icon: "https://img.icons8.com/ios-filled/24/classroom.png",
          text: "90 Live Classes",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/source-code.png",
          text: "5 Enterprise-Level Projects",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/headset.png",
          text: "Code Reviews & Pair Programming",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/video.png",
          text: "500+ Recorded Videos",
        },
      ],
      action: {
        buttonText: "Enroll in Batch 4",
        price: "৳18,000",
      },
      image: ReactMasteryImg,
    },
    highlights: [
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/calendar.png",
        label: "Batch starts",
        value: "Thursday 1st August",
      },
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/clock.png",
        label: "Live class",
        value: "9:00 PM - 11:00 PM (Thursday, Sunday)",
      },
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/rocking-chair.png",
        label: "Seats remaining",
        value: "25",
      },
      {
        icon: null,
        label: "Admissions ongoing",
        value: "4th batch",
      },
    ],
    features: {
      title: "Advanced Skills You'll Develop",
      items: [
        {
          icon: "https://img.icons8.com/color/48/react-native.png",
          description:
            "Build reusable, performant components with React and Hooks.",
        },
        {
          icon: "https://img.icons8.com/color/48/redux.png",
          description:
            "Manage complex application state predictably with Redux Toolkit.",
        },
        {
          icon: "https://img.icons8.com/fluency/48/nextjs.png",
          description:
            "Build SEO-friendly, server-rendered applications with Next.js.",
        },
        {
          icon: "https://img.icons8.com/color/48/typescript.png",
          description:
            "Write robust, scalable, and error-free code with TypeScript.",
        },
        {
          icon: "https://img.icons8.com/fluency/48/test-tube.png",
          description:
            "Test your applications confidently using Jest and React Testing Library.",
        },
      ],
    },
    curriculum: [
      {
        moduleNumber: 1,
        moduleName: "React Fundamentals Refresher",
        moduleDescription: "",
        liveClasses: 10,
        instructor: "David Lee",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 1,
            title: "Week 1-2: Core Concepts Revisited",
            description:
              "A quick, deep dive into JSX, components, props, state, and the component lifecycle.",
            videoInfo: {
              recordedVideos: 40,
              videoDescription:
                "Ensuring a solid foundation before moving to advanced topics.",
            },
          },
        ],
      },
      {
        moduleNumber: 2,
        moduleName: "Advanced React Hooks",
        moduleDescription: "",
        liveClasses: 15,
        instructor: "David Lee",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 3,
            title: "Week 3-4: Mastering Hooks",
            description:
              "In-depth exploration of useEffect, useContext, useReducer, and creating custom hooks.",
            videoInfo: {
              recordedVideos: 60,
              videoDescription:
                "Learn to manage complex state and side effects without classes.",
            },
          },
        ],
      },
    ],
    instructor: [
      {
        name: "David Lee",
        profileImg:
          "https://media.licdn.com/dms/image/D4D03AQH-c7h0m9r2bA/profile-displayphoto-shrink_400_400/0/1708969399478?e=1724284800&v=beta&t=1A2B3C4D5E6F7G8H9I0J1K2L3M4N5O6P",
        experience: "Lead React Developer at Innovate Inc.",
        bio: "David is a seasoned software engineer specializing in building high-performance UIs with React. He is a contributor to several open-source libraries.",
      },
      {
        name: "Maria Garcia",
        profileImg:
          "https://media.licdn.com/dms/image/C4E03AQE2f8s8g1E4oQ/profile-displayphoto-shrink_400_400/0/1651598425969?e=1724284800&v=beta&t=j_k_l_m_n_o_p_q_r_s_t_u_v_w_x_y_z",
        experience: "Full-Stack Engineer & DevOps Advocate",
        bio: "Maria loves connecting the frontend to the backend. She is an expert in building full-stack applications and deploying them to the cloud.",
      },
    ],
    projects: [
      "Social Media Dashboard (with Redux)",
      "Project Management App (Trello Clone)",
      "E-commerce Store with Next.js (SSR)",
      "Blogging Platform with API Routes",
      "Type-Safe Form Library with TypeScript",
    ],
    tools: [
      { name: "React", icon: "https://www.svgrepo.com/show/452092/react.svg" },
      {
        name: "Next.js",
        icon: "https://www.svgrepo.com/show/368858/nextjs.svg",
      },
      {
        name: "Redux Toolkit",
        icon: "https://www.svgrepo.com/show/303557/redux-logo.svg",
      },
      {
        name: "TypeScript",
        icon: "https://www.svgrepo.com/show/373373/typescript.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://www.svgrepo.com/show/333609/tailwind-css.svg",
      },
    ],
    outcomes: [
      {
        title: "Build Scalable Single-Page Applications (SPAs)",
        description:
          "Create fast, dynamic web apps with complex state management.",
        description2:
          "Master component-based architecture for large codebases.",
      },
      {
        title: "Develop Production-Ready Full-Stack Apps",
        description:
          "Leverage Next.js for server-side rendering, routing, and API routes.",
        description2: "Build and deploy high-performance applications.",
      },
      {
        title: "Write Bulletproof Code",
        description:
          "Utilize TypeScript to prevent common bugs and improve code maintainability.",
        description2:
          "Ship applications with confidence through comprehensive testing.",
      },
      {
        title: "Become a Senior-Level React Developer",
        description:
          "Gain the skills needed to tackle complex challenges and lead development projects.",
        description2:
          "Master the ecosystem and tools used by top tech companies.",
      },
    ],
    faqs: [
      {
        question: "Is this course for beginners?",
        answer:
          "No. This is an advanced course. A strong, confident understanding of HTML, CSS, and modern JavaScript (ES6+), including concepts like `map`, `filter`, `promises`, and `async/await`, is essential to succeed.",
      },
      {
        question:
          "What is the difference between this and the Frontend course?",
        answer:
          "The Frontend course teaches you the fundamentals (HTML, CSS, JS). This course assumes you know those fundamentals and teaches you how to use React, a powerful library built on top of them, to build much larger and more complex applications.",
      },
      {
        question: "Why learn TypeScript?",
        answer:
          "TypeScript is the industry standard for large React applications. It helps you catch errors early, makes your code easier to read and refactor, and is a highly sought-after skill by employers.",
      },
    ],
    instrument: [
      {
        description:
          "Strong proficiency in HTML, CSS, and modern JavaScript (ES6+)",
      },
      {
        description:
          "A computer with Node.js and a code editor (like VS Code) installed",
      },
      {
        description:
          "Completion of our Frontend Development course or equivalent knowledge",
      },
    ],
    reviews: [
      {
        _id: "r7",
        student: "Fatima",
        feedback:
          "This course took my React skills to a whole new level. The Next.js and TypeScript modules were worth the price alone. I feel ready for a senior role.",
        rating: 5,
      },
      {
        _id: "r8",
        student: "Leo",
        feedback:
          "Intense but incredibly rewarding. The instructors are experts and the projects are challenging and realistic. Highly recommend for any serious frontend dev.",
        rating: 4.9,
      },
    ],
    cta: [
      {
        title: "Become a Top 10% React Developer",
        description:
          "Go beyond the basics and master the tools used by the best in the industry.",
      },
      {
        title: "Build Enterprise-Grade Applications",
        description:
          "Learn the architecture and patterns needed for large, scalable projects.",
      },
      {
        title: "Massively Increase Your Earning Potential",
        description:
          "Skills like Next.js, Redux, and TypeScript are in high demand and command top salaries.",
      },
      {
        title: "Receive Expert Code Reviews",
        description:
          "Get personalized feedback on your code from senior engineers to improve your quality.",
      },
    ],
  },

  // Number 5 - Full Stack with Django
  {
    id: 6,
    slug: "full-stack-with-django",
    duration: "6 Months",
    classesPerWeek: "2 Live Classes per Week",
    level: "Beginner to Advanced",
    bonus: "2+ Projects after each major module",
    courseName: "Full Stack with Django",
    batch: "Batch 4",
    imageSrc: FullStackImg,
    seatsRemaining: 20,
    daysRemaining: 30,
    overview: {
      title: "Full Stack Web Development with Python & Django",
      highlight: "Python, Django, DRF, React, PostgreSQL",
      shortNote:
        "The ultimate full-stack experience. Batch 4 starts August 10th. Go from zero to deploying a complete web application.",
      description:
        "Become a versatile, end-to-end web developer. Learn to build robust backends with Python and the powerful Django framework, create industry-standard APIs with Django Rest Framework, and connect them to a dynamic, modern frontend built with React. This is your all-in-one path to a full-stack career.",
      features: [
        {
          icon: "https://img.icons8.com/ios-filled/24/classroom.png",
          text: "120 Live Classes",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/source-code.png",
          text: "3 Full-Stack Capstone Projects",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/headset.png",
          text: "Separate Backend & Frontend Mentors",
        },
        {
          icon: "https://img.icons8.com/ios-filled/24/video.png",
          text: "600+ Recorded Videos",
        },
      ],
      action: {
        buttonText: "Enroll in Batch 4",
        price: "৳25,000",
      },
      image: FullStackImg,
    },
    highlights: [
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/calendar.png",
        label: "Batch starts",
        value: "Saturday 10th August",
      },
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/clock.png",
        label: "Live class",
        value: "8:30 PM - 10:30 PM (Saturday, Monday, Wednesday)",
      },
      {
        icon: "https://img.icons8.com/ios-filled/24/000000/rocking-chair.png",
        label: "Seats remaining",
        value: "18",
      },
      {
        icon: null,
        label: "Admissions ongoing",
        value: "4th batch",
      },
    ],
    features: {
      title: "Full-Stack Capabilities You'll Gain",
      items: [
        {
          icon: "https://img.icons8.com/color/48/python.png",
          description:
            "Master Python and build secure, scalable backends with Django.",
        },
        {
          icon: "https://img.icons8.com/fluency/48/database.png",
          description:
            "Design and manage complex databases with PostgreSQL and Django's ORM.",
        },
        {
          icon: "https://img.icons8.com/fluency/48/cloud-link.png",
          description:
            "Create and document powerful RESTful APIs with Django Rest Framework.",
        },
        {
          icon: "https://img.icons8.com/color/48/react-native.png",
          description:
            "Develop interactive and modern single-page applications with React.",
        },
        {
          icon: "https://img.icons8.com/color/48/docker.png",
          description:
            "Containerize and deploy your full-stack applications with Docker.",
        },
      ],
    },
    curriculum: [
      {
        moduleNumber: 1,
        moduleName: "Python Foundations",
        moduleDescription: "",
        liveClasses: 20,
        instructor: "Maria Garcia",
        status: "Upcoming",
        weeks: [
          {
            weekNumber: 1,
            title: "Week 1-3: Python from Scratch",
            description:
              "Master Python basics, data structures, functions, and Object-Oriented Programming (OOP).",
            videoInfo: {
              recordedVideos: 80,
              videoDescription:
                "Build the essential Python skills needed for any backend development role.",
            },
          },
        ],
      },
    ],
    instructor: [
      {
        name: "Murshida K.",
        profileImg:
          "https://media.licdn.com/dms/image/v2/D5622AQGjh9ZTN160mA/feedshare-shrink_1280/B56ZmomvzmHQAs-/0/1759470354536?e=1762387200&v=beta&t=JGL22rwyhhAfw-t5VfRZwJGSuukZFMRQRqzFTMuSKYI",
        experience: "Full Stack Web Developer",
        bio: "Murshida is a skilled Full Stack Web Developer with strong expertise in both frontend and backend development. She has hands-on experience building modern, responsive, and scalable web applications. Her technical skill set includes HTML5, CSS3, Tailwind CSS, JavaScript, TypeScript, ReactJS, NextJS for frontend development, and NodeJS, ExpressJS, Python, FastAPI, MongoDB for backend and database management. With her well-rounded knowledge, Murshida can efficiently design, develop, and deploy full-featured web solutions.",
      },
    ],
    projects: [
      "Full-Stack E-commerce Platform",
      "Real-time Chat Application with Django Channels",
      "Social Network API and Frontend",
      "Recipe Sharing Platform",
      "Online Learning Management System",
    ],
    tools: [
      {
        name: "JavaScript",
        icon: "https://www.svgrepo.com/show/373271/light-node-opened.svg",
      },
      {
        name: "ReactJS",
        icon: "https://www.svgrepo.com/show/452092/react.svg",
      },
      {
        name: "NextJS",
        icon: "https://www.svgrepo.com/show/342062/next-js.svg",
      },

      {
        name: "Python",
        icon: "https://www.svgrepo.com/show/373337/python-opened.svg",
      },
      {
        name: "Django",
        icon: "https://www.svgrepo.com/show/373554/django.svg",
      },

      {
        name: "FastAPI",
        icon: "https://www.svgrepo.com/show/330413/fastapi.svg",
      },
      {
        name: "MongoDB",
        icon: "https://www.svgrepo.com/show/373307/mongodb-opened.svg",
      },
    ],
    outcomes: [
      {
        title: "Develop & Deploy End-to-End Applications",
        description:
          "Confidently work on both the server-side and client-side of a web app.",
        description2:
          "Understand the full lifecycle from development to deployment.",
      },
      {
        title: "Design and Build Robust APIs",
        description:
          "Create secure, well-documented RESTful APIs that can be used by any frontend.",
        description2: "Implement authentication, permissions, and throttling.",
      },
      {
        title: "Master the MERN & MVT Stacks",
        description:
          "Gain proficiency in two of the most popular full-stack architectures.",
        description2: "Become a truly versatile and valuable engineer.",
      },
      {
        title: "Build Database-Driven Applications",
        description:
          "Model complex data relationships and interact with a powerful SQL database.",
        description2:
          "Understand the importance of data integrity and schema design.",
      },
    ],
    faqs: [
      {
        question: "Is this course beginner-friendly?",
        answer:
          "This course is intensive and designed for serious learners. While we start with Python basics, it moves very quickly. A strong desire to learn and the ability to dedicate significant time are crucial.",
      },
      {
        question: "Why Django and React together?",
        answer:
          "This combination is extremely popular in the industry. Django provides a secure and scalable backend, while React provides a fast and modern user experience. Mastering both makes you a highly desirable candidate.",
      },
      {
        question: "Do I need to know JavaScript before starting?",
        answer:
          "It's helpful, but not strictly required. We have a dedicated module on React and modern JavaScript taught by a frontend expert to get you up to speed.",
      },
      {
        question: "Will we learn how to deploy our applications?",
        answer:
          "Absolutely! The final module is dedicated to containerizing your application with Docker and deploying it to a cloud service so you can share your work with the world.",
      },
    ],
    instrument: [
      { description: "A computer with Python, Node.js, and Docker installed" },
      {
        description:
          "Minimum 8GB RAM (16GB recommended for a smooth experience)",
      },
      {
        description:
          "A strong commitment to practice and build alongside the instructors",
      },
    ],
    reviews: [
      {
        _id: "r9",
        student: "Ahmed",
        feedback:
          "Incredible course. Having separate experts for backend and frontend was amazing. I finally feel like a true full-stack developer.",
        rating: 5,
      },
      {
        _id: "r10",
        student: "Samantha",
        feedback:
          "This course connected all the dots for me. From the database to the API to the UI, I now understand how everything works together. Challenging but worth it.",
        rating: 5,
      },
    ],
    cta: [
      {
        title: "Become a Versatile Engineer",
        description:
          "Open up a wider range of job opportunities by mastering the full stack.",
      },
      {
        title: "Build Anything You Can Imagine",
        description:
          "Gain the skills to bring any complex web application idea to life.",
      },
      {
        title: "Learn from Two Specialized Experts",
        description:
          "Get the best of both worlds with dedicated mentors for backend and frontend.",
      },
      {
        title: "Create a Portfolio of Full-Stack Projects",
        description:
          "Build capstone projects that prove your end-to-end development capabilities.",
      },
      {
        title: "Understand How Modern Web Apps are Built",
        description:
          "Go beyond just a single library and master the architecture of real-world applications.",
      },
    ],
  },
];

export const courses: Course[] = coursesRawData.map((course, index) => ({
  ...course,
  id: index + 1,
}));
