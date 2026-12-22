// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Anuja Mushan",
  firstName: "Anuja",
  initials: "AM",
  role: "QA Engineer · Test Automation (SDET)",
  location: "Pune, India",
  intro:
    "I test web and mobile apps end to end — from the requirement to the release — and automate the journeys that matter with Playwright, Selenium and Postman.",
  photo: "/anuja.jpg",
  email: "mushananuja2001@gmail.com",
  phone: "+91 74995 17887",
  phoneHref: "+917499517887",
  linkedin: "https://www.linkedin.com/in/anuja-mushan-877a29208",
  github: "https://github.com/AnujaMushan",
  siteUrl: "https://anuja-mushan-portfolio.vercel.app",
  resume: "/Anuja_Mushan_QA_Resume.pdf",
  roles: ["QA Engineer", "SDET", "Playwright Automation", "API Tester"],
};

export const about = [
  "I'm a Quality Engineer at Testrig Technologies in Pune with 2+ years of experience testing web and mobile applications across real estate, construction and FinTech products.",
  "My focus is Shift-Left quality: I read requirements early, find the risks before code is written, and build automation with Playwright (TypeScript) and Selenium (Java) for the regression flows that run every release.",
  "I enjoy the detective side of QA — investigating defects, separating app, integration, data and environment issues, and doing Root Cause Analysis with developers, product owners and DevOps in Agile teams.",
];

export const stats = [
  { value: 2, suffix: "+", decimals: 0, label: "years in QA" },
  { value: 3, suffix: "", decimals: 0, label: "product domains tested" },
  { value: 9.71, suffix: "", decimals: 2, label: "B.Tech CGPA" },
  { value: 10, prefix: "Top ", suffix: "", decimals: 0, label: "national hardware hackathon" },
];

export const process = [
  { step: "Analyse", text: "Read requirements and acceptance criteria early to spot quality risks before code is written." },
  { step: "Design", text: "Write positive, negative, boundary and alternate-flow scenarios with the test data they need." },
  { step: "Automate", text: "Turn repeatable regression journeys into Playwright and Selenium tests with page objects." },
  { step: "Execute", text: "Run smoke, sanity, regression and exploratory passes across web, Android and iOS." },
  { step: "Investigate", text: "Separate app, integration, data and environment issues and support Root Cause Analysis." },
  { step: "Report", text: "Log reproducible defects with logs and evidence in JIRA, then retest after every fix." },
];

export const experience = [
  {
    company: "Testrig Technologies",
    role: "Quality Analyst Engineer I",
    period: "Oct 2024 – Present",
    location: "Pune, India",
    points: [
      "Tested web and mobile apps across Real Estate (Virtuance), Construction (Operanse) and FinTech (Spentra), covering UI, API and integration layers.",
      "Automated end-to-end and regression workflows with Playwright + TypeScript using reusable page objects, locators and assertions.",
      "Validated REST APIs in Postman — payloads, status codes, authentication, error handling and service-to-portal integrations.",
      "Applied Shift-Left and risk-based testing in Agile sprints to prioritise high-impact flows for release readiness.",
      "Verified data consistency with SQL across apps, backend databases and admin portals; tracked defects and RCA in JIRA.",
      "Used AI-assisted tools for scenario generation, test-case review and script drafting, with manual review of every output.",
    ],
  },
  {
    company: "The Dataflow Group",
    role: "QA Intern",
    period: "Apr 2024 – May 2024",
    location: "Bangalore",
    points: [
      "Executed manual functional and regression test cases for enterprise web applications.",
      "Reported and tracked defects through the full Bug Life Cycle in JIRA.",
      "Reproduced issues with developers, retested fixes and ran smoke tests for release sanity.",
    ],
  },
];

export const skills: { title: string; items: string[] }[] = [
  { title: "Test automation", items: ["Playwright (TS/JS)", "Selenium WebDriver (Java)", "Cucumber / BDD", "Page Object Model", "TestNG", "JUnit", "Mocha", "Chai"] },
  { title: "API & integration", items: ["REST API testing", "Postman", "Request/response validation", "Auth testing", "API automation (basic)"] },
  { title: "Quality engineering", items: ["Shift-Left testing", "Risk-based testing", "Regression optimisation", "Root Cause Analysis", "Test data management", "E2E journey testing"] },
  { title: "Manual testing", items: ["Functional", "Smoke", "Sanity", "Regression", "Integration", "System", "Exploratory", "UI"] },
  { title: "CI/CD & tools", items: ["GitHub Actions", "Jenkins", "GitLab CI", "Git / GitHub", "JIRA", "LambdaTest", "Allure reports"] },
  { title: "Languages & data", items: ["Java", "TypeScript", "JavaScript", "SQL", "HTML / CSS", "MySQL", "MongoDB"] },
];

export const toolbelt = ["Playwright", "Selenium", "Postman", "Cucumber", "TestNG", "GitHub Actions", "Jenkins", "JIRA", "LambdaTest", "Allure", "TypeScript", "Java", "SQL", "MySQL"];

export const projects = [
  { title: "Spentra — FinTech payments", tag: "FinTech", description: "Tested end-to-end payment journeys: employee registration, login, bank and debit card linking, money transfers, transaction history and data sync between app and admin portal.", tech: ["Manual", "Postman", "SQL", "Mobile"] },
  { title: "Virtuance — Real estate platform", tag: "Real estate", description: "Validated business workflows and configurations across web and mobile, with regression and exploratory coverage on high-impact customer flows.", tech: ["Web", "Mobile", "Regression", "JIRA"] },
  { title: "Operanse — Construction management", tag: "Construction", description: "Tested configuration changes, notifications and integrations between the app and admin portals, with SQL checks on backend data.", tech: ["Integration", "SQL", "Agile"] },
  { title: "Playwright E2E automation suite", tag: "Automation", description: "Maintainable end-to-end and regression tests in TypeScript using page objects, reusable components and HTML/Allure reports, run in CI.", tech: ["Playwright", "TypeScript", "POM", "GitHub Actions"] },
  { title: "REST API test collection", tag: "API testing", description: "Postman collections validating payloads, status codes, auth and error handling for service-to-portal integration scenarios.", tech: ["Postman", "REST", "API"] },
  { title: "Smart home automation prototype", tag: "Hackathon", description: "Hardware hackathon build at WIT Solapur that ranked among the top 10 teams nationally.", tech: ["Hardware", "IoT", "Prototype"] },
];

export const education = {
  degree: "B.Tech — Electronics & Telecommunication",
  school: "Walchand Institute of Technology, Solapur",
  period: "2019 – 2023",
  cgpa: "9.71",
};

export const achievements = [
  { title: "National Level Hardware Hackathon", detail: "WIT Solapur · Built a smart home automation prototype, ranked among the top 10 teams." },
  { title: "Data Structures & Algorithms", detail: "Internshala certification · Practical coding exercises across core DSA topics." },
  { title: "Languages", detail: "English (professional) · Hindi & Marathi (native) · Telugu (limited working)" },
];

export const nav = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#process", label: "Process" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
