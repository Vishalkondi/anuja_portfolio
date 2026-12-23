// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Anuja Mushan",
  firstName: "Anuja",
  initials: "AM",
  role: "QA Engineer · Test Automation (SDET)",
  location: "Pune, India",
  intro:
    "I test web, mobile and API applications across the full STLC — from requirement analysis to CI/CD-driven automation — using Playwright, Selenium, Postman and AI-assisted testing with MCP.",
  photo: "/anuja.jpg",
  email: "mushananuja2001@gmail.com",
  phone: "+91 74995 17887",
  phoneHref: "+917499517887",
  linkedin: "https://www.linkedin.com/in/anuja-mushan-877a29208",
  github: "https://github.com/AnujaMushan",
  siteUrl: "https://anuja-mushan-portfolio.vercel.app",
  resume: "/Anuja_Mushan_QA_Resume.pdf",
  roles: ["QA Engineer", "SDET", "Playwright Automation Tester", "API Tester", "AI-Assisted Tester"],
};

export const about = [
  "I'm a Quality Engineer at Testrig Technologies in Pune with 2+ years of experience in manual and automation testing of web, mobile and API applications across E-commerce, FinTech, Real Estate and Construction domains.",
  "I own testing end to end — requirement analysis, test planning, test design, automation framework development, CI/CD integration and reporting. I build Playwright (TypeScript) frameworks with Page Object Model and data-driven tests, and wire them into Jenkins and Bitbucket Pipelines so regression runs on every build.",
  "I use AI-assisted testing and multiple purpose-built MCP (Model Context Protocol) servers to speed up scenario generation, scripting and failure analysis — and track quality with Allure, Grafana and ReportPortal.",
];

export const stats = [
  { value: 2, suffix: "+", decimals: 0, label: "years in QA" },
  { value: 4, suffix: "", decimals: 0, label: "product domains tested" },
  { value: 9.71, suffix: "", decimals: 2, label: "B.Tech CGPA" },
  { value: 10, prefix: "Top ", suffix: "", decimals: 0, label: "national hardware hackathon" },
];

export const process = [
  { step: "Analyse", text: "Read requirements and acceptance criteria early to spot quality risks and plan the test approach." },
  { step: "Design", text: "Write positive, negative, boundary and end-to-end scenarios with the test data they need." },
  { step: "Automate", text: "Build Playwright + TypeScript suites with Page Object Model, reusable components and data-driven tests." },
  { step: "Integrate", text: "Run regression on every build and pull request through Jenkins and Bitbucket Pipelines." },
  { step: "Investigate", text: "Use AI and MCP-assisted failure analysis plus RCA to separate app, integration, data and environment issues." },
  { step: "Report", text: "Publish Allure reports, track pass rate and flaky tests in Grafana/ReportPortal, and log defects in JIRA." },
];

export const experience = [
  {
    company: "Testrig Technologies",
    role: "Quality Analyst Engineer I",
    period: "Oct 2024 – Present",
    location: "Pune, India",
    stack: ["Playwright", "TypeScript", "Jenkins", "Bitbucket Pipelines", "Allure", "MCP", "Postman", "SQL", "JIRA"],
    points: [
      "Owned end-to-end testing for a US-based E-commerce client across every STLC phase: requirement analysis, test planning, test design, automation framework design, execution and reporting.",
      "Built a scalable Playwright + TypeScript automation framework using Page Object Model, reusable components and data-driven tests for UI and API regression suites.",
      "Integrated automation into CI/CD with Jenkins and Bitbucket Pipelines, running regression on every build and pull request.",
      "Hosted centralised test reports with Allure Docker Service, giving the team historical run trends and quick failure triage.",
      "Integrated multiple MCP servers, each scoped to a separate testing problem, to speed up scenario generation, scripting, debugging and failure analysis with AI.",
      "Explored Grafana and ReportPortal to track quality metrics: pass/fail rate, flaky tests, execution time and defect trends.",
      "Performed functional, smoke, sanity, regression, integration, system and exploratory testing on web, Android and iOS using risk-based prioritisation.",
      "Validated FinTech payment workflows, tested REST APIs in Postman and verified data with SQL across apps, backend and admin portals.",
      "Logged defects in JIRA and ran Root Cause Analysis with developers in Agile/Scrum sprints.",
    ],
  },
  {
    company: "The Dataflow Group",
    role: "QA Intern",
    period: "Apr 2024 – May 2024",
    location: "Bangalore, India",
    stack: ["Manual testing", "Regression", "Smoke", "JIRA"],
    points: [
      "Executed manual functional and regression test cases for enterprise web applications and ran smoke tests for release sanity.",
      "Reported and tracked defects through the Bug Life Cycle in JIRA and retested fixes with developers.",
    ],
  },
];

export const skills: { title: string; items: string[] }[] = [
  { title: "Automation testing", items: ["Playwright (TS/JS)", "Selenium WebDriver (Java)", "Cucumber / BDD", "Page Object Model", "Data-Driven Testing", "TestNG"] },
  { title: "AI & MCP", items: ["MCP servers", "AI-assisted test design", "Script generation", "AI failure analysis"] },
  { title: "Manual testing", items: ["Functional", "Regression", "Smoke", "Sanity", "Integration", "System", "Exploratory", "Black Box", "End-to-End", "Test planning"] },
  { title: "API & database", items: ["REST API testing", "Postman", "SQL", "MySQL", "MongoDB (basic)"] },
  { title: "CI/CD & DevOps", items: ["Jenkins", "Bitbucket Pipelines", "GitHub Actions", "Docker", "Git", "Bitbucket", "GitHub"] },
  { title: "Reporting & observability", items: ["Allure Reports", "Allure Docker Service", "Playwright HTML Reports", "ReportPortal", "Grafana"] },
  { title: "Languages", items: ["TypeScript", "JavaScript", "Java", "SQL"] },
  { title: "Tools & process", items: ["JIRA", "LambdaTest", "Agile / Scrum", "STLC", "SDLC", "Bug Life Cycle", "Risk-Based Testing", "Root Cause Analysis"] },
];

export const toolbelt = ["Playwright", "Selenium", "Postman", "Jenkins", "Bitbucket Pipelines", "MCP", "Allure", "Grafana", "ReportPortal", "Docker", "Cucumber", "TestNG", "JIRA", "LambdaTest", "TypeScript", "Java", "SQL"];

export const projects = [
  { title: "US E-commerce platform — end-to-end QA", tag: "E-commerce", description: "Owned testing across the full STLC for a US-based E-commerce client: requirement analysis, test planning and design, automation framework, CI/CD execution and reporting for web and mobile.", tech: ["Playwright", "TypeScript", "Jenkins", "Bitbucket Pipelines", "Allure"] },
  { title: "Playwright automation framework", tag: "Automation", description: "Scalable Playwright + TypeScript framework with Page Object Model, reusable components and data-driven tests covering UI and API regression suites.", tech: ["Playwright", "TypeScript", "POM", "Data-driven"] },
  { title: "AI-assisted testing with MCP", tag: "AI & MCP", description: "Multiple MCP servers, each scoped to one testing problem, to speed up scenario generation, script development, debugging and failure analysis.", tech: ["MCP", "AI", "Failure analysis"] },
  { title: "CI/CD reporting & quality metrics", tag: "Observability", description: "Regression on every build and PR, centralised Allure Docker reports with run history, and Grafana / ReportPortal dashboards for pass rate, flaky tests and execution time.", tech: ["Jenkins", "Allure Docker", "Grafana", "ReportPortal"] },
  { title: "Spentra — FinTech payments", tag: "FinTech", description: "Validated payment journeys — registration, bank and card linking, money transfers and transaction history — with REST API checks in Postman and SQL data validation across app, backend and admin portal.", tech: ["Postman", "REST", "SQL", "Mobile"] },
  { title: "Real estate & construction apps", tag: "Web & mobile", description: "Functional, regression and exploratory testing of business workflows, configurations and integrations on web, Android and iOS, using risk-based prioritisation.", tech: ["Manual", "Regression", "JIRA", "Agile"] },
];

export const education = {
  degree: "B.Tech — Electronics & Telecommunication",
  school: "Walchand Institute of Technology, Solapur",
  period: "Aug 2019 – May 2023",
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
