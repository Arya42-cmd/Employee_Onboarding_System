import { Candidate, Employee, Interview, ImportJob, AuditLog, Notification } from '../types';

export const initialCandidates: Candidate[] = [
  {
    id: "cand-01",
    name: "Arjun Mehta",
    email: "arjun.mehta@example.com",
    phone: "+91 98402 12345",
    role: "Lead Fullstack Engineer",
    department: "Engineering",
    domain: "Java Fullstack, AWS, Kafka",
    status: "Selected",
    dateApplied: "2026-05-20",
    rating: 4.8,
    experience: 8,
    currentCompany: "Infosys Technology Solutions",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    summary: "Senior software craftsman with 8+ years of technical leadership in high-throughput enterprise architectures. Expert in Java/Spring ecosystem, Kafka streaming engines, scalable AWS deployments, and responsive React frontend applications. Proven history of running cross-functional agile teams of 6-12 engineers in Chennai's fintech sector.",
    education: {
      degree: "B.Tech in Computer Science and Engineering",
      university: "Indian Institute of Technology (IIT), Madras",
      year: "2018"
    },
    skills: ["Java 21", "Spring Boot", "Apache Kafka", "AWS (EC2, ECS, RDS)", "React.js", "Docker", "Kubernetes", "PostgreSQL", "System Design"],
    interviewHistory: [
      {
        id: "round-1",
        round: "Round 1: Screening & Core Tech",
        panel: "Anand Kuppuswamy (MTS-3)",
        date: "2026-05-24",
        feedback: "Incredibly strong foundation in Java concurrency, JVM internals, and reactive streaming APIs. Implemented a perfectly optimized producer-consumer queue in the code-sharing interface without hesitation.",
        rating: 4.5,
        status: "pass"
      },
      {
        id: "round-2",
        round: "Round 2: Systems Design",
        panel: "Suresh Prasad (Principal Solutions Architect)",
        date: "2026-05-28",
        feedback: "Superb coverage of eventual consistency paradigms, microservices decomposition, and write-heavy Kafka pipeline tuning. Handled cluster failure simulation questions with expert precision.",
        rating: 4.9,
        status: "pass"
      },
      {
        id: "round-3",
        round: "Round 3: Leadership & Cultural Fit",
        panel: "Meera Raghunathan (Director of Engineering)",
        date: "2026-06-05",
        feedback: "Refined communication style, solid consensus-building approaches, and deep alignment with our technology roadmap. Demonstrates natural leadership qualities that will benefit our Chennai Hub expansions.",
        rating: 4.8,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-1",
        event: "Naukri Ingest Completed",
        date: "2026-05-20",
        user: "System Parser",
        comments: "Candidate profile imported successfully from Naukri.com active job board search (Batch-XCH9). Matching score: 94%",
        important: false
      },
      {
        id: "tl-2",
        event: "Screening Scheduled",
        date: "2026-05-21",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Configured 1st Round of Technical Evaluation. Assigned to Chennai Tech Panel.",
        important: false
      },
      {
        id: "tl-3",
        event: "Round 1: Passed",
        date: "2026-05-24",
        user: "Anand Kuppuswamy",
        comments: "Strong pass (4.5). Advancing candidate to advanced Systems Design Evaluation.",
        important: true
      },
      {
        id: "tl-4",
        event: "Round 2: Passed",
        date: "2026-05-28",
        user: "Suresh Prasad",
        comments: "Exceptional system designer. Highlighted deep Kafka cluster orchestration knowledge.",
        important: true
      },
      {
        id: "tl-5",
        event: "HM Conversation Completed",
        date: "2026-06-05",
        user: "Meera Raghunathan",
        comments: "Highly impressed by behavioral signals and leadership approach under organizational stress.",
        important: true
      },
      {
        id: "tl-6",
        event: "Selected & Document Review initiated",
        date: "2026-06-10",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Applicant moved to Selected state. Requested digital asset verification (payslips, degree, reliving letters) in Document Vault.",
        important: true
      }
    ],
    resumeText: `ARJUN MEHTA — LEAD FULL STACK ENGINEER
Chennai, TN, India | +91 98402 12345 | arjun.mehta@example.com | linkedin.com/in/arjun-mehta

PROFESSIONAL SUMMARY:
Lead Full Stack Architect with 8+ years of industry experience creating reactive microservice pipelines, building cloud computing strategies, and formulating front-end systems in fintech and SaaS workspaces. Highly skilled in Spring Boot, Spring Webflux, Apache Kafka, AWS, React, and Terraform.

QUALIFICATIONS:
• B.Tech in Computer Science & Engineering - IIT Madras (CGPA: 8.9/10), 2018
• Certified Kubernetes Administrator (CKA), AWS Certified Solutions Architect - Professional.

WORK EXPERIENCE:
Infosys Technology Solutions — Chennai, India
Lead Software Architect | June 2021 — Present
• Oversaw a 10-person cross-functional scrum scaling core payment gateways processing 12.5M multi-currency transactions per day.
• Engineered message distribution architectures using Apache Kafka, reducing asynchronous pipeline lag by 72% across global microservices.
• Overhauled client configuration screens in React.js, improving rendering and state synchronization by 40%.
• Reduced Cloud AWS operating expenses by 18% through active Kubernetes pod autoscaling and RDS multi-region replicas optimization.

Wipro Digital Technologies — Chennai, India
Senior Software Engineer | July 2018 — June 2021
• Crafted high-performance REST and gRPC endpoints in Spring Boot for core billing microservice engines.
• Established robust continuous integration pipelines (GitHub Actions, Docker) for automated target environments container deployments.
• Spearheaded onboarding automation, cutting candidate document validation lags in half.`
  },
  {
    id: "cand-02",
    name: "Sneha Nair",
    email: "sneha.nair@example.com",
    phone: "+91 94441 56789",
    role: "Senior React Developer",
    department: "Engineering",
    domain: "React, Next.js, UI/UX",
    status: "Interviewing",
    dateApplied: "2026-05-22",
    rating: 4.4,
    experience: 6,
    currentCompany: "TCS Chennai Development Center",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    summary: "Senior Frontend Engineer focused on responsive design, modern UI architectures, Next.js and client state engines. Dedicated to craft, modular designs, CSS animation, and accessibility compliance.",
    education: {
      degree: "B.E. in Information Technology",
      university: "Anna University",
      year: "2020"
    },
    skills: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "Framer Motion", "Playwright", "Jest"],
    interviewHistory: [
      {
        id: "sn-round-1",
        round: "Round 1: Frontend Coding",
        panel: "Vignesh Krishnan (Staff UI Engineer)",
        date: "2026-05-26",
        feedback: "Stellar performance in raw JavaScript concepts, React custom hooks design, and DOM lifecycle optimization. Built an interactive data table with infinite scroll live during the session.",
        rating: 4.5,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "sn-tl-1",
        event: "Naukri Ingest Completed",
        date: "2026-05-22",
        user: "System Parser",
        comments: "Imported from batch recruitment sweep. High fit index for Core UI team.",
        important: false
      },
      {
        id: "sn-tl-2",
        event: "Round 1 Passed",
        date: "2026-05-26",
        user: "Vignesh Krishnan",
        comments: "Approved. Move to Lead Panel interview evaluating complex state engines.",
        important: true
      }
    ],
    resumeText: "SNEHA NAIR — SENIOR REACT DEVELOPER\nChennai, TN | +91 94441 56789\nExpert in building modular dashboards, performance instrumentation, and UI/UX engineering."
  },
  {
    id: "cand-03",
    name: "Vikram Malhotra",
    email: "vikram.malhotra@example.com",
    phone: "+91 98841 99887",
    role: "DevOps Architect",
    department: "Cloud Operations",
    domain: "AWS, Kubernetes, Terraform",
    status: "Shortlisted",
    dateApplied: "2026-05-25",
    rating: 4.6,
    experience: 11,
    currentCompany: "Cognizant Technology Solutions",
    location: "Bangalore Hub",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    summary: "Cloud infrastructure architect specialized in containerization automation, multi-region hybrid disaster recovery configurations, and immutable automation stacks via Terraform and Ansible.",
    education: {
      degree: "B.Tech in Information Technology",
      university: "PSG College of Technology, Coimbatore",
      year: "2015"
    },
    skills: ["Terraform", "Kubernetes (EKS/GKE)", "AWS Lambda", "CI/CD (Jenkins, GitLab)", "ArgoCD", "Prometheus", "Golang", "Python"],
    interviewHistory: [],
    timeline: [
      {
        id: "vm-tl-1",
        event: "CV Ingested",
        date: "2026-05-25",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Shortlisted for high experience and CKA certification status.",
        important: true
      }
    ],
    resumeText: "VIKRAM MALHOTRA — CLOUD PLATFORM ARCHITECT\n11+ years leading Kubernetes transformations and automating enterprise clouds."
  },
  {
    id: "cand-04",
    name: "Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+91 97910 88764",
    role: "Director of Product Operations",
    department: "Product Management",
    domain: "Product Strategy, Growth, Agile",
    status: "Offered",
    dateApplied: "2026-05-18",
    rating: 4.9,
    experience: 14,
    currentCompany: "Zoho Corporation",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    summary: "Veteran product management director with exhaustive tenure in Indian SaaS ecosystem. Oversaw international product expansion strategies, user analytics tracking pipelines development, and cross-functional leadership.",
    education: {
      degree: "MBA in General Management",
      university: "Indian Institute of Management (IIM), Bangalore",
      year: "2012"
    },
    skills: ["Product Roadmap", "SaaS Metrics", "A/B Testing Strategies", "SQL Analytics", "UX Validation", "Cross-functional Leadership"],
    interviewHistory: [
      {
        id: "ps-round-1",
        round: "Round 1: Portfolio Review",
        panel: "Harish Sunderam (Product Head)",
        date: "2026-05-22",
        feedback: "Outstanding case delivery on enterprise B2B workflow orchestration solutions. Extremely client-centric.",
        rating: 4.8,
        status: "pass"
      },
      {
        id: "ps-round-2",
        round: "Round 2: Executive Alignment",
        panel: "Nandini Swaminathan (CPO)",
        date: "2026-05-29",
        feedback: "Priya has exceptional strategic vision. Direct fit for our Chennai-led APAC growth targets.",
        rating: 5.0,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "ps-tl-1",
        event: "Naukri Search Selection",
        date: "2026-05-18",
        user: "System Ingester",
        comments: "Selected during automated Executive search pipeline. Highly eligible.",
        important: false
      },
      {
        id: "ps-tl-2",
        event: "Offer Released",
        date: "2026-06-08",
        user: "Deepa Krishnan (VP of HR)",
        comments: "Drafted and sent formal salary package document. Waiting on signed physical copies.",
        important: true
      }
    ],
    resumeText: "PRIYA SHARMA — SaaS PRODUCT LEADER\nLeading metrics, roadmap definitions, and team engineering with a focus on product market fit."
  },
  {
    id: "cand-05",
    name: "Rajesh Kannan",
    email: "rajesh.kannan@example.com",
    phone: "+91 99401 11223",
    role: "ML Platform Engineer",
    department: "Engineering",
    domain: "Python, PyTorch, MLOps",
    status: "Applied",
    dateApplied: "2026-06-01",
    rating: 3.8,
    experience: 4,
    currentCompany: "LatentView Analytics",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    summary: "Data scientist transitioning to Machine Learning engineering. Experienced setting up feature stores, tracking experiments via MLFlow, and serializing complex deep-learning layers.",
    education: {
      degree: "M.Tech in Data Science",
      university: "BITS Pilani (Wilp)",
      year: "2022"
    },
    skills: ["Python", "FastAPI", "Docker", "PyTorch", "MLFlow", "SQL", "Pandas", "Scikit Learn"],
    interviewHistory: [],
    timeline: [
      {
        id: "rk-tl-1",
        event: "Job Application",
        date: "2026-06-01",
        user: "Self Applied (Career Portal)",
        comments: "Resume matched ML Platform specifications. Setup screening queue.",
        important: false
      }
    ],
    resumeText: "RAJESH KANNAN — ML ENGINEER\n4+ years analytics mapping ML models pipeline, scaling data pipelines."
  },
  {
    id: "applied-01",
    name: "Rohan Das",
    email: "rohan.das@example.com",
    phone: "+91 91234 56780",
    role: "React UI Developer",
    department: "Engineering",
    domain: "React, CSS, Tailwind",
    status: "Applied",
    dateApplied: "2026-06-02",
    rating: 4.1,
    experience: 3,
    currentCompany: "TCS Chennai",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    summary: "React developer focused on building responsive user interfaces, modular layout code, and maintaining Tailwind utility structures.",
    education: {
      degree: "B.Tech in IT",
      university: "Anna University",
      year: "2023"
    },
    skills: ["React", "TypeScript", "Tailwind CSS", "Redux Toolkit"],
    interviewHistory: [],
    timeline: [
      {
        id: "tl-app-1",
        event: "Resume Screened",
        date: "2026-06-02",
        user: "System Parser",
        comments: "Candidate profile parsed from direct career portal submission. Experience and location matched."
      }
    ],
    resumeText: "ROHAN DAS — REACT UI DEVELOPER\nFrontend specialist with strong focus on custom design patterns."
  },
  {
    id: "applied-02",
    name: "Kavitha Ramaswamy",
    email: "kavitha.r@example.com",
    phone: "+91 98401 22334",
    role: "HR Talent Specialist",
    department: "Human Resources",
    domain: "Talent Acquisition, Sourcing",
    status: "Applied",
    dateApplied: "2026-06-05",
    rating: 4.2,
    experience: 4,
    currentCompany: "Wipro Technical Service",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    summary: "HR Professional with 4 years sourcing IT talent in Southern India. Skilled in managing recruiter pipelines and screening automation scripts.",
    education: {
      degree: "MBA in Human Resources",
      university: "Madras University",
      year: "2022"
    },
    skills: ["Talent Sourcing", "Interview Coordination", "Compensation Benchmarking", "ATS Systems"],
    interviewHistory: [],
    timeline: [
      {
        id: "tl-app-2",
        event: "Profile Logged",
        date: "2026-06-05",
        user: "System Ingester",
        comments: "Recieved application for HR Partner role. Awaiting recruiter review confirmation."
      }
    ],
    resumeText: "KAVITHA RAMASWAMY — HR SPECIALIST\nSpecialized in technical staffing and full-cycle candidate care."
  },
  {
    id: "applied-03",
    name: "Abhishek Sen",
    email: "abhishek.sen@example.com",
    phone: "+91 99620 44556",
    role: "Backend Architect",
    department: "Engineering",
    domain: "Spring Boot, Java, microservices",
    status: "Applied",
    dateApplied: "2026-06-08",
    rating: 4.5,
    experience: 7,
    currentCompany: "HCL Technologies",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    summary: "7+ years experienced backend developer specializing in Spring Boot microservices, high-throughput database optimization, and cloud configurations.",
    education: {
      degree: "B.E. in Computer Science",
      university: "Jadavpur University",
      year: "2019"
    },
    skills: ["Java 17", "Spring Boot", "PostgreSQL", "Kafka", "Docker", "RESTful APIs"],
    interviewHistory: [],
    timeline: [
      {
        id: "tl-app-3",
        event: "Ingest Done",
        date: "2026-06-08",
        user: "System Parser",
        comments: "Direct referral from Senior Java Developer. Marked as High Priority Application."
      }
    ],
    resumeText: "ABHISHEK SEN — BACKEND LEAD\nJava/Spring expert with extensive microservices background."
  },
  {
    id: "short-01",
    name: "Deepak Sundar",
    email: "deepak.sundar@example.com",
    phone: "+91 97890 33445",
    role: "UI & Interaction Designer",
    department: "Engineering",
    domain: "Figma, CSS, Interaction Design",
    status: "Shortlisted",
    dateApplied: "2026-05-28",
    rating: 4.3,
    experience: 5,
    currentCompany: "Cognizant Technology Services",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    summary: "Highly skilled UI Developer with an eye for detail. Specialized in creating scalable component ecosystems and micro-interactions in Framer Motion.",
    education: {
      degree: "B.Sc in Visual Communication",
      university: "Loyola College, Chennai",
      year: "2021"
    },
    skills: ["Figma", "HTML5", "SASS", "Tailwind CSS", "Framer Motion", "React Core UI"],
    interviewHistory: [],
    timeline: [
      {
        id: "tl-short-1",
        event: "Shortlisted for Portfolio",
        date: "2026-05-29",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Stellar portfolio detailing SaaS platform design from end-to-end. Selected for initial screening round."
      }
    ],
    resumeText: "DEEPAK SUNDAR — UI DESIGNER\nFocused on bridging the gap between product strategy and pristine code implementations."
  },
  {
    id: "short-02",
    name: "Simran Kaur",
    email: "simran.k@example.com",
    phone: "+91 91761 55667",
    role: "Marketing Manager",
    department: "Marketing",
    domain: "Digital Brand Management, SEO",
    status: "Shortlisted",
    dateApplied: "2026-05-30",
    rating: 4.2,
    experience: 6,
    currentCompany: "Freshworks Chennai",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    summary: "B2B SaaS Marketer with proven records building performance marketing engines and increasing organic search CTR by over 45%.",
    education: {
      degree: "MBA in Marketing",
      university: "Symbiosis Institute, Pune",
      year: "2020"
    },
    skills: ["Google Analytics", "SaaS Funnel Analytics", "SEO Strategy", "Copywriting", "HubSpot Automation"],
    interviewHistory: [],
    timeline: [
      {
        id: "tl-short-2",
        event: "Moved to Shortlist",
        date: "2026-06-01",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Direct fit for Corporate Brand lead expansion. Sourcing completed."
      }
    ],
    resumeText: "SIMRAN KAUR — GROWTH MARKETER\nSaaS brand strategist looking to leverage organic SEO and direct acquisition funnels."
  },
  {
    id: "short-03",
    name: "Manoj Kumar",
    email: "manoj.kumar@example.com",
    phone: "+91 90030 66778",
    role: "System Engineer",
    department: "Cloud Operations",
    domain: "Linux, scripting, virtualization",
    status: "Shortlisted",
    dateApplied: "2026-06-02",
    rating: 4.0,
    experience: 4,
    currentCompany: "Sify Technologies",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    summary: "Dedicated Linux system administrator focusing on automated cron schedules, secure firewalls, and server hardening techniques.",
    education: {
      degree: "B.E. in Electronics & Communication",
      university: "PSG College, Coimbatore",
      year: "2022"
    },
    skills: ["RHEL Linux", "Bash Scripting", "Nginx Server", "Docker Containers", "VMware Engine"],
    interviewHistory: [],
    timeline: [
      {
        id: "tl-short-3",
        event: "Shortlisted",
        date: "2026-06-04",
        user: "Suresh Prasad (Lead Architect)",
        comments: "Verified basic UNIX operational fluency. Candidate moved into the shortlisted hiring pipeline folder."
      }
    ],
    resumeText: "MANOJ KUMAR — LINUX DEV\nStrong server engineer with focus on security updates and system diagnostics."
  },
  {
    id: "screen-01",
    name: "Aditya Vardhan",
    email: "aditya.vardhan@example.com",
    phone: "+91 94440 33221",
    role: "Frontend Team Lead",
    department: "Engineering",
    domain: "React, Angular, UI Architecture",
    status: "Screening",
    dateApplied: "2026-05-24",
    rating: 4.6,
    experience: 9,
    currentCompany: "Mindtree Corporation",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    summary: "Senior Frontend Lead with 9 years of code craftsmanship. Master of modular javascript frameworks, modern build systems, and technical leadership.",
    education: {
      degree: "M.Tech in Software Engineering",
      university: "VIT University, Vellore",
      year: "2017"
    },
    skills: ["React Core Architecture", "Angular", "Vite Bundler", "TypeScript", "Performance Analysis", "Agile Leadership"],
    interviewHistory: [
      {
        id: "scr-1-r1",
        round: "Recruiter Resume Check",
        panel: "Sowmya Rajan (Recruiter)",
        date: "2026-05-26",
        feedback: "Highly polished leader with direct frontend management logs. Perfect communication.",
        rating: 4.8,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-scr-1",
        event: "Screening Scheduled",
        date: "2026-05-26",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Assigned initially to technical panel screening queue. Handled initial CV fit verification."
      }
    ],
    resumeText: "ADITYA VARDHAN — FRONTEND ARCHITECT\nFrontend expert specialized in responsive dashboards, custom state models, and developer onboarding."
  },
  {
    id: "screen-02",
    name: "Nisha Pillai",
    email: "nisha.pillai@example.com",
    phone: "+91 98840 88990",
    role: "QA Automation Architect",
    department: "Engineering",
    domain: "Cypress, Selenium, API Test",
    status: "Screening",
    dateApplied: "2026-06-03",
    rating: 4.3,
    experience: 6,
    currentCompany: "Capgemini India",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    summary: "Quality Engineer with 6+ years automated testing experience. Highly competent configuring modern CI/CD test grids and automation matrices.",
    education: {
      degree: "B.Tech in Computer Science",
      university: "Amrita Vishwa Vidyapeetham",
      year: "2020"
    },
    skills: ["Cypress", "Selenium", "Postman API", "Playwright", "Jenkins Pipelines", "SQL Diagnostics"],
    interviewHistory: [],
    timeline: [
      {
        id: "tl-scr-2",
        event: "Screening Queued",
        date: "2026-06-04",
        user: "System Parser",
        comments: "QA profile moved into initial evaluation stage for verification."
      }
    ],
    resumeText: "NISHA PILLAI — AUTOMATION QA\nReliable systems check software expert establishing regression suites and e2e integrations."
  },
  {
    id: "screen-03",
    name: "Karthik Raja",
    email: "karthik.raja@example.com",
    phone: "+91 98412 55443",
    role: "Solutions Support Lead",
    department: "Customer Success",
    domain: "API Debugging, Client Care",
    status: "Screening",
    dateApplied: "2026-06-04",
    rating: 4.1,
    experience: 5,
    currentCompany: "Zoho Corp",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    summary: "Support Team Lead focusing on technical troubleshooting, customer satisfaction logs, and custom SQL analytics queries on user trends.",
    education: {
      degree: "B.Sc in Computer Science",
      university: "Madurai Kamaraj University",
      year: "2021"
    },
    skills: ["SQL Database Queries", "REST Interface Debugging", "Zendesk ATS", "Technical Sourcing Support", "Team Leadership"],
    interviewHistory: [],
    timeline: [
      {
        id: "tl-scr-3",
        event: "Screening Active",
        date: "2026-06-05",
        user: "Ananya Iyer (HR Specialist)",
        comments: "Configured phone screen check with applicant to trace core motivations."
      }
    ],
    resumeText: "KARTHIK RAJA — SOLUTIONS LEAD\nBridging enterprise product support logs and dev bug tracking channels."
  },
  {
    id: "screen-04",
    name: "Swati Deshmukh",
    email: "swati.d@example.com",
    phone: "+91 91760 77889",
    role: "Technical Writer",
    department: "Product Management",
    domain: "UX Writing, API Documentation",
    status: "Screening",
    dateApplied: "2026-06-05",
    rating: 4.2,
    experience: 4,
    currentCompany: "Oracle Financial Services",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    summary: "Expert UX writer and document specialist. Skilled at simplifying complex technical designs and microservice architectures into flawless API books.",
    education: {
      degree: "B.A. in English Literature",
      university: "St. Xavier's College, Mumbai",
      year: "2022"
    },
    skills: ["Markdown Syntax", "Git & GitHub API", "Docusaurus Engine", "UX Copywriting", "Technical Illustration"],
    interviewHistory: [],
    timeline: [
      {
        id: "tl-scr-4",
        event: "Ingest Done",
        date: "2026-06-06",
        user: "System Ingester",
        comments: "Moved to Screening stage. Sent preliminary documentation portfolio assignment."
      }
    ],
    resumeText: "SWATI DESHMUKH — TECH DOCUMENTATION WRITER\nClean structured user cookbooks, developer guides, and API documentation architectures."
  },
  {
    id: "intcand-01",
    name: "Gaurav Patel",
    email: "gaurav.patel@example.com",
    phone: "+91 99520 88771",
    role: "Node.js Backend Engineer",
    department: "Engineering",
    domain: "Express, MongoDB, Postgres",
    status: "Interviewing",
    dateApplied: "2026-05-20",
    rating: 4.5,
    experience: 5,
    currentCompany: "Virtusa Consulting Chennai",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    summary: "Backend Engineer with deep expertise in server side Javascript, fast Express pipelines, secure data structures, and Redis data caches.",
    education: {
      degree: "B.E. in Computer Science",
      university: "Anna University",
      year: "2021"
    },
    skills: ["Node.js", "Express.js", "PostgreSQL", "Redis", "Jest Framework", "Docker Engine"],
    interviewHistory: [
      {
        id: "int-1-r1",
        round: "Round 1: DSA & JavaScript Coding",
        panel: "Vignesh Krishnan (Staff UI)",
        date: "2026-06-01",
        feedback: "Flawless coding on async promise loops and complex SQL nested schema operations. Strongly recommended to advance.",
        rating: 4.6,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-int-1",
        event: "Round 2 Scheduled",
        date: "2026-06-02",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Assigned candidate to Lead Panel evaluating system design and caching configurations."
      }
    ],
    resumeText: "GAURAV PATEL — NODE BACKEND DEVELOPER\nScaling server side Node microservices, structuring relational models, and designing secure middlewares."
  },
  {
    id: "intcand-02",
    name: "Divya Nambiar",
    email: "divya.n@example.com",
    phone: "+91 98403 66554",
    role: "Data Analyst",
    department: "Product Management",
    domain: "Python, SQL, Tableau Charts",
    status: "Interviewing",
    dateApplied: "2026-05-22",
    rating: 4.4,
    experience: 6,
    currentCompany: "L&T Infotech",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    summary: "Senior Data Analyst expert at querying massive records datasets and converting complex business analytics charts into actionable product milestones.",
    education: {
      degree: "M.Sc in Applied Statistics",
      university: "Madras Christian College",
      year: "2020"
    },
    skills: ["SQL", "Python Pandas", "Tableau Charts", "PowerBI Reports", "A/B Testing Diagnostics", "Product Operations"],
    interviewHistory: [
      {
        id: "int-2-r1",
        round: "Round 1: Analytical Query Screen",
        panel: "Meera Raghunathan (Director)",
        date: "2026-05-28",
        feedback: "Incredibly fast SQL structuring. Structured intricate window functions and CTE expressions within minutes.",
        rating: 4.5,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-int-2",
        event: "Round 1 Approved",
        date: "2026-05-28",
        user: "Meera Raghunathan",
        comments: "High fit index. Proceeding to product manager live case review next week."
      }
    ],
    resumeText: "DIVYA NAMBIAR — DATA ANALYST LEADER\nTransforming raw log telemetry patterns into structured strategic roadmap pipelines."
  },
  {
    id: "intcand-03",
    name: "Harish Balaji",
    email: "harish.b@example.com",
    phone: "+91 95000 11223",
    role: "Cyber Security Analyst",
    department: "Cloud Operations",
    domain: "Compliance, Pen Testing, AWS",
    status: "Interviewing",
    dateApplied: "2026-05-25",
    rating: 4.3,
    experience: 5,
    currentCompany: "Verizon Chennai Hub",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    summary: "Security Specialist focusing on container validation logs, auditing TLS channels, and configuring IAM rules on cloud assets.",
    education: {
      degree: "B.Tech in Information Security",
      university: "SASTRA University, Thanjavur",
      year: "2021"
    },
    skills: ["AWS SecUI", "Penetration Diagnostics", "Docker Security audits", "Compliance Reporting", "TLS Handshakes"],
    interviewHistory: [
      {
        id: "int-3-r1",
        round: "Round 1: SecOps & Shell Audits",
        panel: "Suresh Prasad (Solutions Architect)",
        date: "2026-06-02",
        feedback: "Outstanding answers on AWS Security configuration layers and container vulnerability mitigation paths.",
        rating: 4.4,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-int-3",
        event: "Advancing to Round 2",
        date: "2026-06-03",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Excellent initial screening performance logs. Moving candidate to formal Security Leadership Interview."
      }
    ],
    resumeText: "HARISH BALAJI — CLOUD SECURITY SPECIALIST\nReviewing compliance, automating vuln scanners, and deploying secure network protocols."
  },
  {
    id: "sel-01",
    name: "Preethi Raghavan",
    email: "preethi.r@example.com",
    phone: "+91 97901 33441",
    role: "Principal Product Designer",
    department: "Engineering",
    domain: "Figma UX Design, Storyboards",
    status: "Selected",
    dateApplied: "2026-05-18",
    rating: 4.9,
    experience: 9,
    currentCompany: "PayPal Chennai Hub",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    summary: "Product Designer with 9 years crafting user interface layouts. Led deep customer interviews, configured design systems, and improved active user conversion.",
    education: {
      degree: "B.Des in Product Design",
      university: "NID, Ahmedabad",
      year: "2017"
    },
    skills: ["Figma Enterprise", "User Journey Surveys", "Dynamic Prototypes", "A/B Testing Designs", "CSS styling layout"],
    interviewHistory: [
      {
        id: "sel-1-r1",
        round: "Round 1: Design Review",
        panel: "Harish Sunderam (Product)",
        date: "2026-05-22",
        feedback: "Stellar layout sense. High contrast designs matching our branding directives.",
        rating: 4.9,
        status: "pass"
      },
      {
        id: "sel-1-r2",
        round: "Round 2: Executive Fit",
        panel: "Nandini Swaminathan (CPO)",
        date: "2026-05-30",
        feedback: "Direct match for lead designer placement. Selected.",
        rating: 5.0,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-sel-1",
        event: "Moved to Selected",
        date: "2026-06-05",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Candidate portfolio cleared. Initiating standard offer approval paperwork with VP of HR."
      }
    ],
    resumeText: "PREETHI RAGHAVAN — PRINCIPAL DESIGNER\nScaling B2B checkout dashboards, configuring token systems, and crafting memorable brand stories."
  },
  {
    id: "sel-02",
    name: "Sanjay Krishnan",
    email: "sanjay.k@example.com",
    phone: "+91 98842 55660",
    role: "Site Reliability Architect",
    department: "Cloud Operations",
    domain: "Kubernetes, AWS, Terraform",
    status: "Selected",
    dateApplied: "2026-05-20",
    rating: 4.7,
    experience: 8,
    currentCompany: "Intel India",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    summary: "Infrastructure Architect focused on zero downtime, continuous integration servers, and scalable cloud performance monitoring.",
    education: {
      degree: "B.Tech in Computer Engineering",
      university: "IIT Madras",
      year: "2018"
    },
    skills: ["Kubernetes", "AWS Cloud", "Prometheus Metrics", "Terraform", "CI/CD server", "Go Programming"],
    interviewHistory: [
      {
        id: "sel-2-r1",
        round: "Round 1: Architecture Defense",
        panel: "Suresh Prasad (Solutions Architect)",
        date: "2026-05-25",
        feedback: "Extremely strong answers defining secure load balancing algorithms and hybrid cloud failover limits.",
        rating: 4.8,
        status: "pass"
      },
      {
        id: "sel-2-r2",
        round: "Round 2: Director Fit",
        panel: "Meera Raghunathan (Engineering)",
        date: "2026-06-01",
        feedback: "Clear fit. Clear leadership logs and robust telemetry design skills.",
        rating: 4.6,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-sel-2",
        event: "Selected State",
        date: "2026-06-08",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Approved by leadership panel. Preparing document collection folder in digital vault."
      }
    ],
    resumeText: "SANJAY KRISHNAN — SITE RELIABILITY ENGINEER\nAutomating infrastructure deployments, reducing load alerts, and managing highly reliable services."
  },
  {
    id: "sel-03",
    name: "Meenakshi Sundaram",
    email: "meena.sundaram@example.com",
    phone: "+91 94441 22881",
    role: "Agile Scrum Master",
    department: "Product Management",
    domain: "Product Delivery, Scrum, Kanban",
    status: "Selected",
    dateApplied: "2026-05-23",
    rating: 4.6,
    experience: 7,
    currentCompany: "Atlassian Chennai",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    summary: "Senior Agile Practitioner with 7+ years guiding fast software delivery teams. Experienced optimizing task boards, sizing sprints, and tracking efficiency reports.",
    education: {
      degree: "B.E. in Information Technology",
      university: "Anna University",
      year: "2019"
    },
    skills: ["Certified Scrum Master (CSM)", "Jira Portfolio", "Agile metrics", "Risk Mitigation", "Team Coaching"],
    interviewHistory: [
      {
        id: "sel-3-r1",
        round: "Round 1: Agile Case Study",
        panel: "Meera Raghunathan (Director)",
        date: "2026-05-30",
        feedback: "Perfect understanding of resource bottlenecks and coaching difficult stakeholders. Strongly approved.",
        rating: 4.7,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-sel-3",
        event: "Hiring Approved",
        date: "2026-06-04",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Clears all interview rounds. Selected for incoming scrum master position."
      }
    ],
    resumeText: "MEENAKSHI SUNDARAM — SCRUM MASTER\nDirecting technical standups, grooming robust backlogs, and accelerating build-to-ship speed indices."
  },
  {
    id: "off-01",
    name: "Vijay Anand",
    email: "vijay.anand@example.com",
    phone: "+91 99620 99887",
    role: "Director of Software Delivery",
    department: "Executive Leadership",
    domain: "Talent Strategy, Scale, Budgeting",
    status: "Offered",
    dateApplied: "2026-05-01",
    rating: 5.0,
    experience: 16,
    currentCompany: "Amazon Web Services",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    summary: "Experienced software delivery executive who scaled technical operations from 50 to 500+ developers in cloud SaaS spaces.",
    education: {
      degree: "M.S. in Computer Science",
      university: "Georgia Institute of Technology",
      year: "2010"
    },
    skills: ["Technical Leadership", "Financial Engineering", "SaaS Cloud Frameworks", "Director Sourcing", "Agile scaling"],
    interviewHistory: [
      {
        id: "off-1-r1",
        round: "Round 1: Strategy Auditing",
        panel: "Nandini Swaminathan (CPO)",
        date: "2026-05-15",
        feedback: "Incredible perspective on system execution budgets and resource retention plans.",
        rating: 5.0,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-off-1",
        event: "Offer Transmitted",
        date: "2026-06-01",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Formal job offer proposal with detailed compensation metrics signed and transmitted to candidate."
      }
    ],
    resumeText: "VIJAY ANAND — ENGINEERING LEADER\nLeading enterprise engineering teams, balancing business directives, and optimizing delivery speed."
  },
  {
    id: "off-02",
    name: "Anupama Hegde",
    email: "anupama.hegde@example.com",
    phone: "+91 98409 11222",
    role: "Lead HR Business Partner",
    department: "Human Resources",
    domain: "Onboarding Strategy, Compliance",
    status: "Offered",
    dateApplied: "2026-05-10",
    rating: 4.7,
    experience: 8,
    currentCompany: "Tata Consultancy Services",
    location: "Bangalore Hub",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    summary: "Experienced HR Partner specializing in compensation structures, dispute reconciliation, and regional talent retention programs.",
    education: {
      degree: "Master of Social Work (PM & IR)",
      university: "Tata Institute of Social Sciences (TISS)",
      year: "2018"
    },
    skills: ["HR Compliance", "Employee Relations", "Job Classification", "Performance Standards", "Onboarding Systems"],
    interviewHistory: [
      {
        id: "off-2-r1",
        round: "Round 1: People Management Case",
        panel: "Deepa Krishnan (VP HR)",
        date: "2026-05-20",
        feedback: "Outstanding empathy combined with precise knowledge of South India labor practices. Highly approved.",
        rating: 4.8,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-off-2",
        event: "Offer Dispatched",
        date: "2026-06-05",
        user: "Ananya Iyer (HR Specialist)",
        comments: "Salary package breakdown authorized. Candidate review in progress."
      }
    ],
    resumeText: "ANUPAMA HEGDE — HR LEADER\nCultivating stable enterprise teams, managing employee feedback, and designing safe workspace structures."
  },
  {
    id: "off-03",
    name: "Raghavendra Rao",
    email: "raghavendra.r@example.com",
    phone: "+91 91765 44332",
    role: "Principal AI Scientist",
    department: "Engineering",
    domain: "Deep Learning, LLM, Neural Nets",
    status: "Offered",
    dateApplied: "2026-05-12",
    rating: 4.9,
    experience: 12,
    currentCompany: "Microsoft Research India",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    summary: "Veteran AI Research Engineer with 12+ years optimizing neural architectures and fine-tuning lightweight models for Edge-node deployment.",
    education: {
      degree: "PhD in Machine Learning",
      university: "IISc Bangalore",
      year: "2014"
    },
    skills: ["PyTorch", "LLM Fine-Tuning", "Transformer Architectures", "CUDA Optimization", "Python Server APIs"],
    interviewHistory: [
      {
        id: "off-3-r1",
        round: "Round 1: Technical Presentation",
        panel: "Suresh Prasad (Solutions Architect)",
        date: "2026-05-25",
        feedback: "Pioneering insights into distributed model training layouts. Perfect score on system optimizations.",
        rating: 5.0,
        status: "pass"
      }
    ],
    timeline: [
      {
        id: "tl-off-3",
        event: "Offer Release Done",
        date: "2026-06-08",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Strategic lead AI offer extended. High value resource for Chennai intelligent platform core."
      }
    ],
    resumeText: "DR. RAGHAVENDRA RAO — AI SCIENTIST\nDesigning state-of-the-art neural algorithms, deploying models, and publishing original ML patents."
  },
  {
    id: "rej-01",
    name: "Amit Trivedi",
    email: "amit.trivedi@example.com",
    phone: "+91 90033 11122",
    role: "Junior Web Developer",
    department: "Engineering",
    domain: "HTML, CSS, basic JS",
    status: "Rejected",
    dateApplied: "2026-05-10",
    rating: 2.5,
    experience: 1,
    currentCompany: "Freelance",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    summary: "Aspiring developer with foundational HTML and CSS skills. Missing experience with robust Javascript structures.",
    education: {
      degree: "B.Sc in Computer Science",
      university: "Madras University",
      year: "2025"
    },
    skills: ["HTML5", "CSS3", "Basic Javascript", "WordPress Styling"],
    interviewHistory: [
      {
        id: "rej-1-r1",
        round: "Round 1: Frontend Screening",
        panel: "Vignesh Krishnan (Staff UI)",
        date: "2026-05-15",
        feedback: "Lacks basic React custom hook knowledge, state models, and asynchronous programming logic. Not suitable.",
        rating: 2.0,
        status: "fail"
      }
    ],
    timeline: [
      {
        id: "tl-rej-1",
        event: "Application Rejected",
        date: "2026-05-16",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Polite rejection notification dispatched via applicant tracking template."
      }
    ],
    resumeText: "AMIT TRIVEDI — JUNIOR CODER\nFoundational web coder seeking entry-level opportunity to build page templates."
  },
  {
    id: "rej-02",
    name: "Sheryl Fernandes",
    email: "sheryl.f@example.com",
    phone: "+91 98402 77665",
    role: "Visual Designer",
    department: "Marketing",
    domain: "Brochure Layouts, Photoshop",
    status: "Rejected",
    dateApplied: "2026-05-12",
    rating: 2.8,
    experience: 2,
    currentCompany: "Local Ad Agency",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    summary: "Graphic designer skilled in vector assets and corporate layouts. Missing necessary software platform UX experience.",
    education: {
      degree: "Diploma in Fine Arts",
      university: "Government College of Fine Arts, Chennai",
      year: "2024"
    },
    skills: ["Adobe Photoshop", "Adobe Illustrator", "Corporate Banner Design"],
    interviewHistory: [
      {
        id: "rej-2-r1",
        round: "Round 1: Design Check",
        panel: "Harish Sunderam (Product)",
        date: "2026-05-18",
        feedback: "Candidate's portfolio specializes in print media. Missing web design skills, SaaS flow ideas, and Figma proficiency.",
        rating: 2.5,
        status: "fail"
      }
    ],
    timeline: [
      {
        id: "tl-rej-2",
        event: "Rejected",
        date: "2026-05-19",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Moved to rejected state. Notified of match deficit."
      }
    ],
    resumeText: "SHERYL FERNANDES — GRAPHIC DESIGNER\nCreating stunning print catalog illustrations and advertising graphics."
  },
  {
    id: "rej-03",
    name: "Pranav Shah",
    email: "pranav.shah@example.com",
    phone: "+91 91764 88775",
    role: "Desktop Technician",
    department: "Cloud Operations",
    domain: "Hardware repair, basic networking",
    status: "Rejected",
    dateApplied: "2026-05-15",
    rating: 3.0,
    experience: 3,
    currentCompany: "Local IT Repair Shop",
    location: "Bangalore Hub",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    summary: "Desktop support professional skilled in troubleshooting hardware. Does not possess required container orchestration skills.",
    education: {
      degree: "B.Sc in Hardware Administration",
      university: "Annamalai University",
      year: "2022"
    },
    skills: ["Windows Support", "Hardware repairs", "CAT6 Cabling", "LAN Diagnostics"],
    interviewHistory: [
      {
        id: "rej-3-r1",
        round: "Round 1: DevOps Basics",
        panel: "Suresh Prasad (Solutions Architect)",
        date: "2026-05-22",
        feedback: "Has had no exposure to cloud computing, Linux administration, or Kubernetes. Not eligible for DevOps Architect profile.",
        rating: 2.0,
        status: "fail"
      }
    ],
    timeline: [
      {
        id: "tl-rej-3",
        event: "Rejection Dispatched",
        date: "2026-05-23",
        user: "Sowmya Rajan (Recruiter)",
        comments: "Email dispatch done. Profile cataloged in basic backup technical database files."
      }
    ],
    resumeText: "PRANAV SHAH — IT TECHNICIAN\nFriendly technical troubleshoot support agent installing active network boxes."
  },
  {
    id: "rej-04",
    name: "Shruti Srinivasan",
    email: "shruti.s@example.com",
    phone: "+91 99621 55660",
    role: "Content Coordinator",
    department: "Marketing",
    domain: "Blog Post Writing, Editing",
    status: "Rejected",
    dateApplied: "2026-05-18",
    rating: 3.2,
    experience: 2,
    currentCompany: "Local Digital Paper",
    location: "Chennai Hub - OMR",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    summary: "Creative writer who curates lifestyle blogs and handles newsletter columns. Lacks tech industry copy experience.",
    education: {
      degree: "B.A. in journalism",
      university: "MOP Vaishnav College, Chennai",
      year: "2024"
    },
    skills: ["Copywriting", "Blog Posting", "Proofreading Pages", "Newsletter Sourcing"],
    interviewHistory: [
      {
        id: "rej-4-r1",
        round: "Round 1: Marketing Copy Test",
        panel: "Lead Growth Specialist",
        date: "2026-05-24",
        feedback: "Lifestyle writing is clean but cannot compose deep technical SEO summaries or detailed B2B reports.",
        rating: 3.0,
        status: "fail"
      }
    ],
    timeline: [
      {
        id: "tl-rej-4",
        event: "Rejected Status Set",
        date: "2026-05-25",
        user: "Ananya Iyer (HR Specialist)",
        comments: "Marked as Rejected. Automated mail sent thanking candidate for interest and time spent."
      }
    ],
    resumeText: "SHRUTI SRINIVASAN — BLOG COORDINATOR\nCrafting engaging human interest newsletters and content programs."
  }
];

export const initialEmployees: Employee[] = [
  {
    id: "emp-01",
    name: "Suresh Prasad",
    email: "suresh.prasad@aiinfotech.com",
    employeeId: "EMP-2022-089",
    role: "Principal Solutions Architect",
    department: "Engineering",
    joinDate: "2022-03-15",
    location: "Chennai Hub",
    status: "Active",
    manager: "Meera Raghunathan",
    anniversaryDay: "March 15",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "emp-02",
    name: "Meera Raghunathan",
    email: "meera.r@aiinfotech.com",
    employeeId: "EMP-2020-004",
    role: "Director of Engineering",
    department: "Engineering",
    joinDate: "2020-01-10",
    location: "Chennai Hub",
    status: "Active",
    manager: "Karthik Subbaraj (VP Tech)",
    anniversaryDay: "January 10",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "emp-03",
    name: "Sowmya Rajan",
    email: "sowmya.rajan@aiinfotech.com",
    employeeId: "EMP-2023-112",
    role: "Lead Talent Acquisition Partner",
    department: "Human Resources",
    joinDate: "2023-05-18",
    location: "Chennai Hub",
    status: "Active",
    manager: "Deepa Krishnan (VP HR)",
    anniversaryDay: "May 18",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "emp-04",
    name: "Vignesh Krishnan",
    email: "vignesh.k@aiinfotech.com",
    employeeId: "EMP-2024-034",
    role: "Staff UI Engineer",
    department: "Engineering",
    joinDate: "2024-02-14",
    location: "Chennai Hub",
    status: "Active",
    manager: "Meera Raghunathan",
    anniversaryDay: "February 14",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "emp-05",
    name: "Ananya Iyer",
    email: "ananya.iyer@aiinfotech.com",
    employeeId: "EMP-2025-012",
    role: "Senior HR Specialist",
    department: "Human Resources",
    joinDate: "2025-11-01",
    location: "Chennai Hub",
    status: "Onboarding",
    manager: "Deepa Krishnan",
    anniversaryDay: "November 01",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
  }
];

export const initialInterviews: Interview[] = [
  {
    id: "int-01",
    candidateId: "cand-02",
    candidateName: "Sneha Nair",
    role: "Senior React Developer",
    roundName: "Round 2: System Design & Performance",
    date: "2026-06-12", // Today
    time: "14:30",
    duration: 60,
    panels: ["Vignesh Krishnan (Staff UI)", "Suresh Prasad (Principal Solutions Architect)"],
    status: "scheduled"
  },
  {
    id: "int-02",
    candidateId: "cand-05",
    candidateName: "Rajesh Kannan",
    role: "ML Platform Engineer",
    roundName: "Round 1: Python & MLOps Screening",
    date: "2026-06-12", // Today
    time: "16:00",
    duration: 45,
    panels: ["Karthick Ramani (Senior ML Engineer)"],
    status: "scheduled"
  },
  {
    id: "int-03",
    candidateId: "cand-01",
    candidateName: "Arjun Mehta",
    role: "Lead Fullstack Engineer",
    roundName: "Round 3: Leadership & Cultural Fit",
    date: "2016-06-05", // Historic
    time: "11:00",
    duration: 60,
    panels: ["Meera Raghunathan (Director)"],
    status: "completed"
  }
];

export const initialImportJobs: ImportJob[] = [
  {
    id: "job-01",
    fileName: "Naukri_Premium_CV_Inbound_12Jun2026.csv",
    importDate: "2026-06-12 09:15",
    parsedCount: 42,
    status: "completed",
    importedBy: "Sowmya Rajan",
    department: "Engineering"
  },
  {
    id: "job-02",
    fileName: "Finance_Lead_Candidates_Tier1Chennai.xlsx",
    importDate: "2026-06-11 14:22",
    parsedCount: 18,
    status: "completed",
    importedBy: "Ananya Iyer",
    department: "Corporate Finance"
  },
  {
    id: "job-03",
    fileName: "DevOps_Unmatched_ParserErrors.csv",
    importDate: "2026-06-10 11:05",
    parsedCount: 0,
    status: "failed",
    importedBy: "Sowmya Rajan",
    department: "Cloud Operations"
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: "log-01",
    timestamp: "2026-06-12 10:14:15",
    event: "User Session Authenticated (Chennai IP Range)",
    user: "sowmya.rajan@aiinfotech.com",
    status: "Success",
    category: "Auth",
    ipAddress: "182.74.88.192 (Airtel Enterprise Chennai)"
  },
  {
    id: "log-02",
    timestamp: "2026-06-12 09:20:01",
    event: "Batch Candidate Ingest (Naukri_Premium_CV_Inbound_12Jun2026.csv)",
    user: "sowmya.rajan@aiinfotech.com",
    status: "Success",
    category: "Data Ingest",
    ipAddress: "182.74.88.192"
  },
  {
    id: "log-03",
    timestamp: "2026-06-11 17:35:12",
    event: "Employee File Upload Action Rejected (Invalid Hash Signature)",
    user: "system.vault@aiinfotech.com",
    status: "Warning",
    category: "Security",
    ipAddress: "127.0.0.1 (Docker Host)"
  },
  {
    id: "log-04",
    timestamp: "2026-06-11 12:15:30",
    event: "Admin configuration updated: Regional Ingest Throttle set to 50 CV/min",
    user: "meera.r@aiinfotech.com",
    status: "Success",
    category: "Admin",
    ipAddress: "202.83.18.4"
  }
];

export const initialNotifications: Notification[] = [
  {
    id: "not-01",
    timestamp: "10 mins ago",
    message: "Candidate Arjun Mehta submitted all verified digital proof logs for HR preview.",
    type: "success",
    unread: true
  },
  {
    id: "not-02",
    timestamp: "1 hour ago",
    message: "Scheduler conflict resolved: Rajesh Kannan assigned to Karthick Ramani's ML screening slots.",
    type: "info",
    unread: true
  },
  {
    id: "not-03",
    timestamp: "Yesterday",
    message: "Naukri.com Active API Ingest finished with 2 parse format warnings.",
    type: "warning",
    unread: false
  }
];
