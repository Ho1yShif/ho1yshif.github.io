// Experience Data
const ExperiencesData = [
  {
    organization: "Render",
    role: "Developer Relations Engineer",
    from_date: "Dec 2025",
    to_date: "Present",
    description:
      "● Spearheaded Render's first-ever AI conference, the AI Coding Summit, alongside sponsors like Google DeepMind and Cloudflare",
  },
  {
    organization: "Saturdata",
    role: "Founder",
    from_date: "Jan 2025",
    to_date: "Present",
    description:
      "● Write, plan, record, market, and manage [Saturdata](https://saturdata.github.io/), the data community podcast.",
  },
  {
    organization: "Torpedo Software LLC",
    role: "Educational Curriculum Designer",
    from_date: "Jan 2023",
    to_date: "Present",
    description: `● Designing curriculum and writing lessons for <a href="https://www.roblox.com/games/1334669864/Lua-Learning" target="_blank" rel="noopener noreferrer">Lua Learning</a>, an award-winning Roblox game with 9M+ visits and 150K+ monthly active users`,
  },
  {
    organization: "LinkedIn",
    role: "Content Creator",
    from_date: "Jun 2022",
    to_date: "Present",
    description:
      "● Build a community of 13K+ followers, generating thousands of impressions per post, including a [viral post](https://www.linkedin.com/posts/shifra-isaacs_today-an-interviewer-finally-asked-the-question-activity-6995474652022067200-e1Et) that garnered 500K+ impressions\n● Share data insights and offer perspectives on recruiting and the tech industry to spark meaningful conversations\n● Use humor to demystify complex data and engineering topics, making them accessible and relatable to a broader audience\n● Craft content that informs, entertains, and offers a unique perspective on the intersection of technology and daily life",
  },
  {
    organization: "Ascend.io",
    role: "Founding Developer Relations Advocate",
    from_date: "Mar 2025",
    to_date: "Dec 2025",
    description: `● Wrote 100+ docs to launch a new documentation site, improving product readiness and onboarding
● Automated release notes pipeline with Python, AI, and GitHub Actions, reducing manual work by 90%
● Led GTM strategy with data evangelists and creators to drive launch awareness and team engagement`,
  },
  {
    organization: "Sigma Computing",
    role: "Data Analyst & Technical Support Engineer",
    from_date: "May 2024",
    to_date: "Mar 2025",
    description: `● Developed Snowflake SQL dashboard to identify improvement areas in customer satisfaction (CSAT)
● Led CSAT analysis to improve satisfaction scores while accommodating a 50% rise in chat volume
● Built data application to streamline billing updates across RevOps, Finance, and Sales organizations
● Wrote external documentation for embedding applications using TypeScript, APIs, and authentication
● Analyzed impact of CSAT on retention metrics to evaluate Support's role in shaping customer strategy
● Collaborated cross-functionally with engineering and customer success to investigate the relationship between CSAT and retention metrics, driving actionable insights to improve customer retention
● Forecasted the impact of in-house AI tools on chat coverage to inform support workflow decisions
● Built a data application to replace PTO scheduling in ADP, streamlining workflows and enhancing data visibility
● Ensured 96% CSAT and <1 minute response time while consulting on data models and infrastructure`,
  },
  {
    organization: "Podium Education",
    role: "Data Programming Team Lead",
    from_date: "May 2023",
    to_date: "Aug 2023",
    description: `● Facilitated classroom instruction to college students, teaching introductory SQL, Tableau, and Python for practical data science
● Graded weekly coding assignments and final projects for a diverse cohort of 60+ students, demonstrating strong organizational skills
● Provided personalized one-on-one guidance during office hours to address individual learning needs`,
  },
  {
    organization: "Annalect",
    role: "Data Scientist",
    from_date: "Jan 2023",
    to_date: "May 2024",
    description: `● Achieved $750K savings by developing methodology to diagnose and QA discrepancies in CPM pricing
● Facilitated million-dollar marketing pitches through efficient data ETL, securing high-value contracts
● Leveraged logistic regression machine learning modeling to build custom Nissan marketing audiences
● Automated first-party Nissan sales data load using Python, achieving a 92% reduction in lead time
● Owned and leveraging B2B data with 250M rows in Redshift, delivering targeted marketing audiences
● Led Confluence documentation of new processes and maintenance of existing datasets and scripts
● Desiged Tableau dashboards to track MoM Nissan model market demographics and uncover insights
● Managed client expectations, translating business needs into data solutions that drive team decisions`,
  },
  {
    organization: "Crash Course",
    role: "Technical Script Writer",
    from_date: "Nov 2022",
    to_date: "Nov 2023",
    description: `● Authored 9 episodes of the <a href="https://www.youtube.com/watch?v=yBFu9HxiD88&list=PLID58IQe16nFgbHGRCj5QEXKUpVIilpDN&index=29" target="_blank" rel="noopener noreferrer">Crash Course: Code and Programming for Beginners</a> series, amassing 180K+ views and 10K+ hours of watch time on YouTube`,
  },
  {
    organization: "DataLemur",
    role: "Technical Writer & Product Manager",
    from_date: "Aug 2022",
    to_date: "Jan 2023",
    description: `● Supported author Nick Singh's data science platform and achieved 100K+ users within 10 months
● Documented, tested, and improved 200+ SQL and mathematics problems, solutions, and hints
● Instituted metadata tagging system and SQL style conventions to standardize the platform`,
  },
  {
    organization: "JPMorgan Chase & Co.",
    role: "AI & Data Science Summer Analyst",
    from_date: "Jun 2022",
    to_date: "Aug 2022",
    description: `● Leveraged XGBoost algorithm in Python to improve wallet estimation regression model by 94.1%
● Won 2022 Housing Affordability Challenge among 140 interns by implementing PCA and projecting HPI
● Conducted literature review to research machine learning methods and strategies for wallet estimation`,
  },
  {
    organization: "Prose",
    role: "Growth Data Analyst Intern",
    from_date: "Jan 2022",
    to_date: "May 2022",
    description: `● Built last-click attribution model in BigQuery to track $40M annual marketing spend across channels
● Automated Looker dashboard based on attribution model to report WoW and MoM channel metrics
● Tested gift products to determine their impact on customer churn and drive stakeholder decisions`,
  },

  {
    organization: "Cross River Bank",
    role: "Data Technology Analyst Intern",
    from_date: "Jun 2021",
    to_date: "Aug 2021",
    description: `● Created Capacity Planning Model to streamline project costing for the entire IT department
● Developed multinomial logistic regression model for loan classification in Python
● Presented accomplishments throughout summer internship to CEO and C-Level managers`,
  },
];

// Typing effect roles
const TypingRoles = [
  "DevRel",
  "Data Scientist",
  "Technical Writer",
  "Educator",
];

// Link type → tooltip text (used by renderLinks)
const LINK_TOOLTIPS = {
  github: "github",
  website: "visit",
  publication: "publication",
  linkedin: "linkedin",
  youtube: "youtube",
  spotify: "spotify",
  roblox: "roblox",
};

// Skill values for the work entries, in display order
const WORK_SKILLS = ["build", "teach", "speak", "write"];

// Work entries for work.sql. The skill is one of WORK_SKILLS.
// A featured entry also needs an image and a summary. Its card opens the first link.
const PortfolioData = [
  // ── Build ─────────────────────────────────────────────────────────────────
  {
    skill: "build",
    title: "Wrapped for LinkedIn",
    role: "Developer",
    organization: "Render",
    featured: true,
    summary: "A live app that turns LinkedIn analytics into a shareable year in review, with public code.",
    description:
      "Wrapped for LinkedIn transforms your LinkedIn activity into an engaging, visual story inspired by Spotify Wrapped. Discover your most impactful posts, understand who's engaging with your content, and check out your year in review.",
    image: "assets/images/projects/wrapped.png",
    links: [
      { type: "website", url: "https://wrappedforlinkedin.onrender.com/" },
      { type: "github", url: "https://github.com/render-examples/wrapped-for-linkedin" },
      { type: "publication", url: "https://render.com/blog/how-to-turn-your-linkedin-analytics-into-a-year-in-review" },
    ],
  },
  {
    skill: "build",
    title: "Trender",
    role: "Developer",
    organization: "Render",
    description:
      "Trender is a distributed analytics platform that tracks trending GitHub repositories across Python, TypeScript/Next.js, Go, and the Render ecosystem. Uses Render Workflows for parallel processing and a 3-layer data pipeline (Raw → Staging → Analytics) for high-performance analytics.",
    image: "assets/images/projects/trender.png",
    links: [
      { type: "website", url: "https://trender.onrender.com/" },
      { type: "github", url: "https://github.com/render-examples/trender" },
    ],
  },
  {
    skill: "build",
    title: "DataLemur",
    role: "Technical writer and product manager",
    organization: "DataLemur",
    description:
      "SQL & data analytics interview practice and preparation platform for the data community.",
    image: "assets/images/projects/datalemur.webp",
    links: [
      { type: "website", url: "https://datalemur.com" },
    ],
  },
  {
    skill: "build",
    title: "Classification of Fall Out Boy Eras",
    role: "Researcher",
    organization: "Rutgers University",
    description:
      "Academic research project applying machine learning techniques to classify different musical eras of Fall Out Boy, published in Rutgers academic journal.",
    image: "assets/images/projects/fob.jpg",
    links: [
      { type: "github", url: "https://github.com/Ho1yShif/FOB_LR_public" },
      { type: "publication", url: "https://arestyrurj.libraries.rutgers.edu/index.php/arestyrurj/article/view/232" },
    ],
  },
  {
    skill: "build",
    title: "New Jersey Flood Prediction",
    role: "Developer",
    description:
      "Predictive model for flood risk assessment in New Jersey using historical weather data and geographic information systems.",
    image: "assets/images/projects/flood-nj.jpeg",
    links: [
      { type: "github", url: "https://github.com/Ho1yShif/cgi_flood_prediction_mitigation" },
    ],
  },

  // ── Teach ─────────────────────────────────────────────────────────────────
  {
    skill: "teach",
    title: "Lua Learning",
    role: "Curriculum designer",
    organization: "Torpedo Software",
    metric: "9M+ visits",
    featured: true,
    summary: "Curriculum and lessons for an award-winning Roblox game that teaches programming.",
    description:
      "Interactive educational game teaching Lua programming concepts, reaching 9M+ visits and helping developers learn programming fundamentals.",
    image: "assets/images/projects/lua-learning.webp",
    links: [
      { type: "roblox", url: "https://www.roblox.com/games/1334669864/Lua-Learning" },
    ],
  },
  {
    skill: "teach",
    title: "Crash Course: Code and Programming for Beginners",
    role: "Technical script writer",
    organization: "Study Hall",
    metric: "180K+ views",
    featured: true,
    summary: "Scripts for 9 episodes that teach Java and object-oriented programming to beginners.",
    description:
      "A 9-episode series that teaches Java and object-oriented programming to beginners.",
    image: "https://i.ytimg.com/vi/yBFu9HxiD88/hqdefault.jpg",
    links: [
      { type: "youtube", url: "https://www.youtube.com/playlist?list=PLID58IQe16nFgbHGRCj5QEXKUpVIilpDN" },
    ],
  },
  {
    skill: "teach",
    title: "Localhost",
    role: "Workshop leader",
    organization: "Render",
    description:
      "Delivered a hands-on workshop building an agentic code reviewer three ways: a naive in-process agent, queue-based background agents, and Render Workflows. The progression showed how the built-in durability, automatic retries, and parallel fan-out in Workflows replace the fragile coordination code teams would otherwise own.",
    links: [
      { type: "website", url: "https://render.com/tutorials/deploy-ai-agents-on-render" },
    ],
  },
  {
    skill: "teach",
    title: "AI Coding Summit",
    role: "Workshop speaker",
    organization: "GitNation",
    description:
      "Led a hands-on workshop deploying a real-time voice agent to the cloud using LiveKit and Render, covering architecture, environment configuration, debugging, and scaling.",
    links: [],
  },
  {
    skill: "teach",
    title: "Mastering Science Communication",
    role: "Science communicator",
    organization: "Midwest Big Data Hub",
    description:
      "Shared insider tips and strategies for effective science communication, focusing on translating complex technical concepts for diverse audiences.",
    links: [],
  },
  {
    skill: "teach",
    title: "Computer Science Career Pathways",
    role: "Panelist",
    organization: "Carlmont High School",
    description:
      "Participated in career panel for AP Computer Science students alongside Meta engineers, sharing insights on industry pathways, daily responsibilities in tech roles, and practical advice for transitioning from academics to professional software development.",
    links: [],
  },
  {
    skill: "teach",
    title: "CS Education & AP Exam Success",
    role: "Educational advisor",
    organization: "BayCSC",
    description:
      "Delivered comprehensive workshop on computer science education pathways and AP exam preparation strategies, providing Bay Area students with practical study techniques, career guidance, and industry insights to maximize academic and professional success.",
    links: [],
  },

  // ── Speak ─────────────────────────────────────────────────────────────────
  {
    skill: "speak",
    title: "Why Render is the fastest path to production",
    organization: "Render",
    metric: "10M+ views",
    featured: true,
    summary: "A Render product video about how to take an app from code to production.",
    description:
      "A Render product video about how to take an app from code to production.",
    image: "https://i.ytimg.com/vi/vK4IiavkvnQ/hqdefault.jpg",
    links: [
      { type: "youtube", url: "https://www.youtube.com/watch?v=vK4IiavkvnQ" },
    ],
  },
  {
    skill: "speak",
    title: "TechLeadConf",
    role: "Speaker",
    organization: "GitNation",
    featured: true,
    summary: "A recorded talk with a live demo of a RAG pipeline, traced end to end and deployed on Render.",
    description:
      "Gave a talk showing engineering leaders how to build for developer experience in a world where developers are both people and AI agents, rethinking tooling, platform decisions, and feedback loops so they serve human and agentic developers alike. Included a live demo of a RAG pipeline built with Pydantic AI, traced end to end in Logfire, and deployed on Render.",
    image: "https://i.ytimg.com/vi/IKOWgr3KXk8/hqdefault.jpg",
    links: [
      { type: "youtube", url: "https://www.youtube.com/watch?v=IKOWgr3KXk8&t=12s" },
    ],
  },
  {
    skill: "speak",
    title: "PyAI London @ AI Engineer Europe",
    role: "Speaker",
    organization: "Pydantic AI",
    description:
      "Spoke at the PyAI London event at the AI Engineer Europe conference, sharing how to build reliable, production-grade observable AI agents and the Render infrastructure that make agentic systems durable at scale.",
    links: [
      { type: "youtube", url: "https://www.youtube.com/watch?v=KaQNo3BSfZM&t=369s" },
    ],
  },
  {
    skill: "speak",
    title: "PR.ide",
    role: "Host",
    organization: "Render",
    description:
      "Opened PR.ide, a Render community event for LGBTQ+ builders during AI Engineer World's Fair week, sponsored by Mintlify.",
    links: [
      { type: "website", url: "https://luma.com/8rw9j9t5" },
    ],
  },
  {
    skill: "speak",
    title: "Transforming Data with Intelligence (TDWI)",
    role: "Speaker",
    organization: "1105 Media",
    description:
      "Gave a talk showcasing the value of an autonomous agent that can diagnose an error in a data pipeline and automatically open a pull request to fix it, with no human in the loop.",
    links: [],
  },
  {
    skill: "speak",
    title: "AI in Finance Forum",
    role: "Featured speaker",
    organization: "CFO Leadership",
    description:
      "Led a fireside chat exploring the role of the CFO as an AI leader: someone who doesn't need to build models but does need to lead transformation. Attendees gained clarity on building credibility, spotting opportunities, and bringing their teams along for the AI journey.",
    links: [],
  },
  {
    skill: "speak",
    title: "Women in Data Boston",
    role: "Featured speaker",
    organization: "Sigma Computing",
    description:
      "Delivered keynote on data leadership and women in tech, resulting in all data leader prospects moving forward in the marketing funnel.",
    links: [],
  },
  {
    skill: "speak",
    title: "Saturdata",
    role: "Co-host",
    organization: "Saturdata",
    description:
      "Co-hosted the community podcast humanizing the data world for the next generation.",
    links: [
      { type: "youtube", url: "https://www.youtube.com/@SaturdataPod" },
      { type: "spotify", url: "https://open.spotify.com/show/5QolhKm1jDZzVuHO0S9ZBo" },
      { type: "linkedin", url: "https://www.linkedin.com/company/saturdata/" },
      { type: "website", url: "https://saturdata.github.io/" },
    ],
  },
  {
    skill: "speak",
    title: "Data Science for Finance Professionals",
    role: "Podcast guest",
    organization: "FP&A Today",
    description:
      "Explored how data science transforms financial analysis and strategic decision-making, highlighting practical applications and the critical role of data-driven insights in modern corporate finance.",
    links: [
      { type: "youtube", url: "https://www.youtube.com/watch?v=lWFpcwcSmQg&themeRefresh=1" },
      { type: "spotify", url: "https://open.spotify.com/episode/0D3BaBiRxY4hAAGB1IITfQ?si=a6a09d5af2ea4da9" },
    ],
  },
  {
    skill: "speak",
    title: "How to Pivot to a Career in Tech",
    role: "Podcast guest",
    organization: "Ready Set Do",
    description:
      "Shared the journey from music to data and how to pivot to a career in tech in general, emphasizing the importance of practical applications and identifying the most impactful skills to learn.",
    links: [
      { type: "youtube", url: "https://youtu.be/JtF8b7k8nO8?si=Vhj1iO7c9itUbx_3" },
      { type: "spotify", url: "https://readysetdo.xyz/episodes/how-to-pivot-to-a-career-in-te" },
    ],
  },
  {
    skill: "speak",
    title: "How does this make my developer's day better?",
    role: "Interviewee",
    organization: "HackerNoon",
    description:
      "Talked about why I skipped AI-generated video, how to run demos at scale, and how to build trust with the 7M+ developers on Render.",
    links: [
      { type: "website", url: "https://hackernoon.com/how-does-this-make-my-developers-day-better-asks-render-founding-devrel-engineer-shifra-williams" },
    ],
  },
  {
    skill: "speak",
    title: "From Day One to a Team of Five",
    role: "Interviewee",
    organization: "GitNation",
    description:
      "Talked about educating developers, building for agents, and Render's first year sponsoring GitNation events.",
    links: [
      { type: "website", url: "https://gitnation.org/blog/render/" },
    ],
  },

  // ── Write ─────────────────────────────────────────────────────────────────
  {
    skill: "write",
    title: "Building production AI agents: a data pipeline approach",
    role: "Author",
    organization: "Render blog",
    description:
      "How treating AI agents as data pipelines improves reliability, error recovery, and observability in production, with Pydantic AI and Render Workflows. Published Dec 14, 2026.",
    links: [
      { type: "website", url: "https://render.com/blog/building-production-ai-agents-a-data-pipeline-approach" },
    ],
  },
  {
    skill: "write",
    title: "How to turn your LinkedIn analytics into a year in review",
    role: "Author",
    organization: "Render blog",
    description:
      "How to create a LinkedIn year in review with Wrapped for LinkedIn, from impressions and new followers to top posts and badges. Published Dec 10, 2026.",
    links: [
      { type: "website", url: "https://render.com/blog/how-to-turn-your-linkedin-analytics-into-a-year-in-review" },
    ],
  },
  {
    skill: "write",
    title: "What does \"production\" mean in the era of agentic development?",
    role: "Author",
    organization: "Render blog",
    featured: true,
    summary: "What production means in the era of agents, with a self-check to try before your next deploy.",
    description:
      "What production means in the era of agents, with a self-check to try before the next deploy. Published Nov 17, 2026.",
    image: "assets/images/projects/production-meaning.jpg",
    links: [
      { type: "website", url: "https://render.com/blog/what-does-production-mean-in-the-era-of-agentic-development" },
    ],
  },
];

// Date of the last manual update to the metric values
const METRICS_UPDATED = "Dec 2026";

// Skills Data
const SkillsData = [
  {
    category: "Domains",
    tags: [
      "Data science",
      "Data analytics",
      "Data engineering",
      "Developer relations",
      "Product management",
      "Technical writing",
    ],
  },
  {
    category: "Programming",
    tags: [
      "Python",
      "AI",
      "Machine Learning",
      "ETL/ELT",
      "OOP",
      "Linux terminal",
      "JavaScript",
      "R",
      "Java",
      "Lua",
    ],
  },
  {
    category: "Data platforms",
    tags: ["Snowflake", "Redshift", "Databricks", "BigQuery", "dbt"],
  },
  {
    category: "Business intelligence",
    tags: ["Excel", "Looker", "Tableau", "Sigma", "A/B testing"],
  },
  {
    category: "Cloud",
    tags: [
      "GCP",
      "AWS",
      "Azure",
      "Git",
      "GitHub",
      "GitHub Actions",
      "CI/CD",
      "DevOps",
      "DataOps",
    ],
  },
  {
    category: "Product",
    tags: [
      "Product management",
      "UI/UX design",
      "Figma",
      "Roadmapping",
      "User research",
    ],
  },
  {
    category: "Developer relations",
    tags: [
      "Marketing",
      "Social media",
      "Community building",
      "Public speaking",
      "Demos",
    ],
  },
  {
    category: "Mathematics",
    tags: ["Statistics", "A/B Testing", "Linear algebra", "Time series"],
  },
  {
    category: "Documentation",
    tags: ["Linear", "Jira", "Confluence", "Docusaurus", "Mintlify"],
  },
  {
    category: "Interests",
    tags: [
      "Cooking & baking",
      "Travel",
      "Reading",
      "Music",
      "Podcasting",
      "Voice acting",
      "Audio engineering",
    ],
  },
];

// Acknowledgements Data
const AcknowledgementsData = [
  {
    name: "Rachel Cappell",
    url: "https://www.linkedin.com/in/rachel-cappell-cpa-a154474/",
  },
  { name: "Zack Williams", url: "https://www.boatbomber.com/" },
  { name: "Nick Singh", url: "https://www.linkedin.com/in/nick-singh-tech/" },
  {
    name: "Constant Dugast",
    url: "https://www.linkedin.com/in/constant-dugast-887b15a4/",
  },
  { name: "Brian Risk", url: "https://www.linkedin.com/in/brianrisk/" },
];
