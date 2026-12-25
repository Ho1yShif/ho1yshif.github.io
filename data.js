// Link type: the text of the link in an open work entry
const LINK_LABELS = {
  blog: "blog",
  github: "GitHub",
  linkedin: "LinkedIn",
  publication: "Paper",
  roblox: "Roblox",
  spotify: "Spotify",
  website: "Website",
  youtube: "YouTube",
};

// Work entries, in the order of the table. Put entries without links last.
// content/work-categories.md sets the category.
// The id is part of the link to the entry, so do not change it.
// An image has two files in assets/images/work: <name>-480.webp and <name>-<width>.webp.
// The featured number is the position of the card above the table. A featured entry also
// needs an image and a summary. Its card opens the first link.
const PortfolioData = [
  {
    id: "crash-course",
    title: "Code and programming for beginners",
    role: "Technical script writer",
    organization: "Crash Course Study Hall",
    metric: "180K+ views",
    description:
      "An educational series that teaches Java and object-oriented programming to beginners.",
    image: { name: "crash-course", width: 960, height: 540 },
    links: [
      {
        type: "youtube",
        url: "https://www.youtube.com/playlist?list=PLID58IQe16nFgbHGRCj5QEXKUpVIilpDN",
      },
    ],
  },
  {
    id: "techleadconf",
    title: "TechLeadConf",
    role: "Speaker",
    organization: "GitNation",
    description:
      "Gave a talk showing engineering leaders how to build for developer experience in a world where developers are both people and AI agents, rethinking tooling, platform decisions, and feedback loops so they serve human and agentic developers alike. Included a live demo of a RAG pipeline built with Pydantic AI, traced end to end in Logfire, and deployed on Render.",
    image: { name: "techleadconf", width: 960, height: 540 },
    links: [
      {
        type: "youtube",
        url: "https://www.youtube.com/watch?v=IKOWgr3KXk8&t=12s",
      },
    ],
  },
  {
    id: "wrapped",
    title: "Wrapped for LinkedIn",
    role: "Developer",
    organization: "Render",
    description:
      "Wrapped for LinkedIn transforms your LinkedIn activity into an engaging, visual story inspired by Spotify Wrapped. Discover your most impactful posts, understand who's engaging with your content, and check out your year in review.",
    image: { name: "wrapped", width: 960, height: 504 },
    links: [
      { type: "website", url: "https://wrappedforlinkedin.onrender.com/" },
      {
        type: "github",
        url: "https://github.com/render-examples/wrapped-for-linkedin",
      },
      {
        type: "blog",
        url: "https://render.com/blog/how-to-turn-your-linkedin-analytics-into-a-year-in-review",
      },
    ],
  },
  {
    id: "trender",
    title: "Trender",
    role: "Developer",
    organization: "Render",
    description:
      "Trender is a distributed analytics platform that tracks trending GitHub repositories across Python, TypeScript/Next.js, Go, and the Render ecosystem. Uses Render Workflows for parallel processing and a 3-layer data pipeline (Raw → Staging → Analytics) for high-performance analytics.",
    image: { name: "trender", width: 960, height: 449 },
    links: [
      { type: "website", url: "https://trender.onrender.com/" },
      { type: "github", url: "https://github.com/render-examples/trender" },
    ],
  },
  {
    id: "datalemur",
    title: "DataLemur",
    role: "Technical writer and product manager",
    organization: "DataLemur",
    description:
      "SQL & data analytics interview practice and preparation platform for the data community. Like Leetcode for data.",
    image: { name: "datalemur", width: 960, height: 619 },
    links: [{ type: "website", url: "https://datalemur.com" }],
  },
  {
    id: "fall-out-boy",
    title: "Classification of Fall Out Boy eras",
    role: "Researcher",
    organization: "Rutgers University",
    description:
      "Academic research project applying machine learning techniques to classify different musical eras of Fall Out Boy, published in Rutgers academic journal.",
    image: { name: "fall-out-boy", width: 650, height: 430 },
    links: [
      { type: "github", url: "https://github.com/Ho1yShif/FOB_LR_public" },
      {
        type: "publication",
        url: "https://arestyrurj.libraries.rutgers.edu/index.php/arestyrurj/article/view/232",
      },
    ],
  },
  {
    id: "flood-prediction",
    title: "New Jersey flood prediction",
    role: "Developer",
    organization: "Rutgers University",
    description:
      "Predictive model for flood risk assessment in New Jersey using historical weather data and geographic information systems.",
    image: { name: "flood-prediction", width: 960, height: 540 },
    links: [
      {
        type: "github",
        url: "https://github.com/Ho1yShif/cgi_flood_prediction_mitigation",
      },
    ],
  },
  {
    id: "localhost",
    title: "Localhost",
    role: "Workshop leader",
    organization: "Render",
    description:
      "Delivered a hands-on workshop building an agentic code reviewer three ways: a naive in-process agent, queue-based background agents, and Render Workflows. The progression showed how the built-in durability, automatic retries, and parallel fan-out in Workflows replace the fragile coordination code teams would otherwise own.",
    links: [
      {
        type: "website",
        url: "https://render.com/tutorials/deploy-ai-agents-on-render",
      },
    ],
  },
  {
    id: "pyai-london",
    title: "PyAI London @ AI Engineer Europe",
    role: "Speaker",
    organization: "Pydantic AI",
    description:
      "Spoke at the PyAI London event at the AI Engineer Europe conference, sharing how to build reliable, production-grade observable AI agents and the Render infrastructure that make agentic systems durable at scale.",
    links: [
      {
        type: "youtube",
        url: "https://www.youtube.com/watch?v=KaQNo3BSfZM&t=369s",
      },
    ],
  },
  {
    id: "pride",
    title: "PR.ide",
    role: "Host",
    organization: "Render",
    description:
      "Opened PR.ide, a Render community event for LGBTQ+ builders during AI Engineer World's Fair week, sponsored by Mintlify.",
    links: [
      {
        type: "youtube",
        url: "https://www.youtube.com/watch?v=1dZmv6q_ZqI&list=PLGtxBdM7nRLU",
      },
      { type: "invite", url: "https://luma.com/8rw9j9t5" },
    ],
  },
  {
    id: "saturdata",
    title: "Saturdata",
    role: "Co-host",
    organization: "Saturdata",
    description:
      "Co-hosted the community podcast humanizing the data world for the next generation.",
    links: [
      { type: "youtube", url: "https://www.youtube.com/@SaturdataPod" },
      {
        type: "spotify",
        url: "https://open.spotify.com/show/5QolhKm1jDZzVuHO0S9ZBo",
      },
      { type: "linkedin", url: "https://www.linkedin.com/company/saturdata/" },
      { type: "website", url: "https://saturdata.github.io/" },
    ],
  },
  {
    id: "finance-podcast",
    title: "Data science for finance professionals",
    role: "Podcast guest",
    organization: "FP&A Today",
    description:
      "Explored how data science transforms financial analysis and strategic decision-making, highlighting practical applications and the critical role of data-driven insights in modern corporate finance.",
    links: [
      {
        type: "youtube",
        url: "https://www.youtube.com/watch?v=lWFpcwcSmQg&themeRefresh=1",
      },
      {
        type: "spotify",
        url: "https://open.spotify.com/episode/0D3BaBiRxY4hAAGB1IITfQ?si=a6a09d5af2ea4da9",
      },
    ],
  },
  {
    id: "career-pivot",
    title: "How to pivot to a career in tech",
    role: "Podcast guest",
    organization: "Ready Set Do",
    description:
      "Shared the journey from music to data and how to pivot to a career in tech in general, emphasizing the importance of practical applications and identifying the most impactful skills to learn.",
    links: [
      {
        type: "youtube",
        url: "https://youtu.be/JtF8b7k8nO8?si=Vhj1iO7c9itUbx_3",
      },
      {
        type: "website",
        url: "https://readysetdo.xyz/episodes/how-to-pivot-to-a-career-in-te",
      },
    ],
  },
  {
    id: "hackernoon",
    title: "How does this make my developer's day better?",
    role: "Interviewee",
    organization: "HackerNoon",
    description:
      "Talked about why I skipped AI-generated video, how to run demos at scale, and how to build trust with the 7M+ developers on Render.",
    links: [
      {
        type: "blog",
        url: "https://hackernoon.com/how-does-this-make-my-developers-day-better-asks-render-founding-devrel-engineer-shifra-williams",
      },
    ],
  },
  {
    id: "gitnation-interview",
    title: "From day one to a team of five",
    role: "Interviewee",
    organization: "GitNation",
    description:
      "Talked about educating developers, building for agents, and Render's first year sponsoring GitNation events.",
    links: [{ type: "blog", url: "https://gitnation.org/blog/render/" }],
  },
  {
    id: "production-agents",
    title: "Building production AI agents: a data pipeline approach",
    role: "Author",
    organization: "Render blog",
    description:
      "How treating AI agents as data pipelines improves reliability, error recovery, and observability in production, with Pydantic AI and Render Workflows. Published Dec 14, 2026.",
    links: [
      {
        type: "blog",
        url: "https://render.com/blog/building-production-ai-agents-a-data-pipeline-approach",
      },
    ],
  },
  {
    id: "linkedin-analytics",
    title: "How to turn your LinkedIn analytics into a year in review",
    role: "Author",
    organization: "Render blog",
    description:
      "How to create a LinkedIn year in review with Wrapped for LinkedIn, from impressions and new followers to top posts and badges. Published Dec 10, 2026.",
    links: [
      {
        type: "blog",
        url: "https://render.com/blog/how-to-turn-your-linkedin-analytics-into-a-year-in-review",
      },
    ],
  },
  {
    id: "class-constructors",
    title: "Chaining class constructors is like Lego",
    role: "Technical script writer",
    organization: "Study Hall",
    featured: 2,
    summary:
      "Wrote a Crash Course episode that shows beginners how one Java constructor can call another.",
    description:
      "An episode of Crash Course: Code and programming for beginners. It teaches how to chain Java class constructors.",
    image: { name: "class-constructors", width: 960, height: 540 },
    links: [
      {
        type: "youtube",
        url: "https://www.youtube.com/watch?v=yBFu9HxiD88&list=PLID58IQe16nFgbHGRCj5QEXKUpVIilpDN&index=28&t=13s",
      },
    ],
  },
  {
    id: "lua-learning",
    title: "Lua Learning",
    role: "Curriculum designer",
    organization: "Torpedo Software",
    metric: "9M+ visits",
    featured: 3,
    summary:
      "Design the curriculum and write lessons for an award-winning Roblox game that teaches Lua. It has 9M+ visits.",
    description:
      "Interactive educational game teaching Lua programming concepts, reaching 9M+ visits and helping developers learn programming fundamentals.",
    image: { name: "lua-learning", width: 768, height: 432 },
    links: [
      {
        type: "roblox",
        url: "https://www.roblox.com/games/1334669864/Lua-Learning",
      },
    ],
  },
  {
    id: "render-video",
    title: "Why Render is the fastest path to production",
    organization: "Render",
    metric: "11M+ views",
    featured: 1,
    summary:
      "Created a 20-second ad for Render that reached 11M+ views on YouTube.",
    description:
      "A Render product video about how to take an app from code to production.",
    image: { name: "render-video", width: 960, height: 540 },
    links: [
      { type: "youtube", url: "https://www.youtube.com/watch?v=vK4IiavkvnQ" },
    ],
  },
  {
    id: "production-meaning",
    title: 'What does "production" mean in the era of agentic development?',
    role: "Author",
    organization: "Render blog",
    description:
      "What production means in the era of agents, based on questions from developers. Includes a self-check to try before the next deploy. Published Nov 17, 2026.",
    image: { name: "production-meaning", width: 960, height: 640 },
    links: [
      {
        type: "blog",
        url: "https://render.com/blog/what-does-production-mean-in-the-era-of-agentic-development",
      },
    ],
  },
  {
    id: "ask-render",
    title: "Ask Render anything",
    role: "Developer",
    organization: "Render",
    featured: 4,
    summary:
      "Built an AI assistant that answers questions from the Render docs, then checks each answer for accuracy and quality.",
    description:
      "A Q&A assistant for the Render docs, built with Pydantic AI agents, Logfire, and Render Workflows. Each answer goes through a seven-stage pipeline that checks its claims, accuracy, and quality, and the app shows what each stage cost.",
    image: { name: "ask-render", width: 960, height: 504 },
    links: [
      {
        type: "website",
        url: "https://pydantic-agents-workflows-frontend.onrender.com/",
      },
      {
        type: "github",
        url: "https://github.com/render-examples/pydantic-agents-workflows",
      },
    ],
  },
  {
    id: "ai-coding-summit",
    title: "AI Coding Summit",
    role: "Workshop speaker",
    organization: "GitNation",
    description:
      "Led a hands-on workshop deploying a real-time voice agent to the cloud using LiveKit and Render, covering architecture, environment configuration, debugging, and scaling.",
    links: [],
  },
  {
    id: "science-communication",
    title: "Mastering science communication",
    role: "Science communicator",
    organization: "Midwest Big Data Hub",
    description:
      "Shared insider tips and strategies for effective science communication, focusing on translating complex technical concepts for diverse audiences.",
    links: [],
  },
  {
    id: "career-pathways",
    title: "Computer science career pathways",
    role: "Panelist",
    organization: "Carlmont High School",
    description:
      "Participated in career panel for AP Computer Science students alongside Meta engineers, sharing insights on industry pathways, daily responsibilities in tech roles, and practical advice for transitioning from academics to professional software development.",
    links: [],
  },
  {
    id: "cs-education",
    title: "CS education & AP exam success",
    role: "Educational advisor",
    organization: "BayCSC",
    description:
      "Delivered comprehensive workshop on computer science education pathways and AP exam preparation strategies, providing Bay Area students with practical study techniques, career guidance, and industry insights to maximize academic and professional success.",
    links: [],
  },
  {
    id: "tdwi",
    title: "Transforming Data with Intelligence (TDWI)",
    role: "Speaker",
    organization: "1105 Media",
    description:
      "Gave a talk showcasing the value of an autonomous agent that can diagnose an error in a data pipeline and automatically open a pull request to fix it, with no human in the loop.",
    links: [],
  },
  {
    id: "ai-in-finance",
    title: "AI in Finance Forum",
    role: "Featured speaker",
    organization: "CFO Leadership",
    description:
      "Led a fireside chat exploring the role of the CFO as an AI leader: someone who doesn't need to build models but does need to lead transformation. Attendees gained clarity on building credibility, spotting opportunities, and bringing their teams along for the AI journey.",
    links: [],
  },
  {
    id: "women-in-data",
    title: "Women in Data Boston",
    role: "Featured speaker",
    organization: "Sigma Computing",
    description:
      "Delivered keynote on data leadership and women in tech, resulting in all data leader prospects moving forward in the marketing funnel.",
    links: [],
  },
];

// Return the featured entries in the order of their cards.
function getFeatured(work) {
  return work
    .filter((item) => item.featured)
    .sort((a, b) => a.featured - b.featured);
}

// Date of the last manual update to the metric values
const METRICS_UPDATED = "Dec 2026";

// Accomplishments for the first screen. A higher pride value comes first.
const CareerData = [
  {
    highlight: "11M+ views on YouTube",
    url: "https://www.youtube.com/watch?v=vK4IiavkvnQ",
    pride: 3,
  },
  {
    highlight: "180K+ programming course views",
    url: "https://www.youtube.com/playlist?list=PLID58IQe16nFgbHGRCj5QEXKUpVIilpDN",
    pride: 2,
  },
  {
    highlight: "Hosted PR.ide, an event celebrating LGBTQ+ developers",
    url: "https://www.youtube.com/watch?v=1dZmv6q_ZqI&list=PLGtxBdM7nRLU",
    pride: 1,
  },
];

const SubjectsTaughtData = [
  "Software engineering",
  "Data science",
  "Data analytics",
  "Writing",
  "Mathematics",
];

// Questions on the first screen. Each answer function must return what its SQL describes.
// A result has text, a link, or both.
const Questions = [
  {
    id: "accomplishments",
    question: "What are you proudest of?",
    sql: "select highlight\nfrom career\norder by pride desc\nlimit 3",
    answer: ({ career }) =>
      [...career]
        .sort((a, b) => b.pride - a.pride)
        .slice(0, 3)
        .map((item) => ({ link: { text: item.highlight, url: item.url } })),
  },
  {
    id: "now",
    question: "What are you doing now?",
    sql: "select role, place\nfrom experience\nwhere to_date = 'Present'",
    answer: ({ experience }) =>
      experience
        .filter((job) => job.to === null)
        .map((job) => ({
          text: job.role,
          link: { text: job.organization, url: job.link },
        })),
  },
  {
    id: "taught",
    question: "What have you taught?",
    sql: "select subject\nfrom subjects_taught",
    answer: ({ subjectsTaught }) =>
      subjectsTaught.map((subject) => ({ text: subject })),
  },
  {
    id: "speak",
    question: "Where can I watch you speak?",
    sql: "select title\nfrom work\nwhere skill = 'speak'",
    answer: ({ work }) =>
      work
        .filter((item) => item.skill === "speak")
        .map((item) => ({
          title: item.title,
          youtube: item.links.find((link) => link.type === "youtube"),
        }))
        .filter((item) => item.youtube)
        .map((item) => ({ link: { text: item.title, url: item.youtube.url } })),
  },
];

// Skills, shown in About
const SkillsData = [
  {
    category: "AI engineering",
    tags: [
      "AI agents",
      "voice agents",
      "RAG",
      "MCP",
      "agent skills",
      "durable workflows",
      "LLM observability",
      "Pydantic AI",
      "LiveKit",
    ],
  },
  {
    category: "Software engineering",
    tags: [
      "Python",
      "JavaScript",
      "Java",
      "Lua",
      "FastAPI",
      "open-source software",
      "AWS",
      "GCP",
      "CI/CD",
    ],
  },
  {
    category: "Data",
    tags: [
      "SQL",
      "R",
      "data pipelines",
      "machine learning",
      "statistics",
      "A/B testing",
      "time series",
      "Snowflake",
      "BigQuery",
      "Redshift",
      "Databricks",
      "dbt",
      "Tableau",
      "Looker",
      "Sigma",
    ],
  },
  {
    category: "Product",
    tags: [
      "Developer experience",
      "agent experience",
      "product management",
      "product launches",
      "user research",
    ],
  },
  {
    category: "Developer relations",
    tags: [
      "Technical writing",
      "public speaking",
      "live demos",
      "hackathons",
      "developer events",
      "partnerships",
      "community building",
      "social media",
      "answer engine optimization (AEO)",
    ],
  },
  {
    category: "Education",
    tags: [
      "Curriculum design",
      "workshops",
      "documentation",
      "video tutorials",
      "podcasting",
    ],
  },
];

// FAQs. The first one is open when the page loads. An answer can contain [text](address) links.
// Do not repeat a question from the first screen.
const FaqData = [
  {
    id: "drives",
    question: "What drives you?",
    sql: "select moment from teaching where sound = 'aha!'",
    answer:
      'Creating "aha!" moments, those lightbulb flashes when a concept finally clicks and unlocks someone\'s next step. I also love building bridges: between tools and users, between technical experts and early-career learners, and between pockets of community that grow stronger together.',
  },
  {
    id: "based",
    question: "Where are you based?",
    sql: "select home from california where fog = 'dramatic' and sourdough is not null",
    answer: "SF Bay Area.",
  },
  {
    id: "matcha",
    question: "What's your favorite matcha?",
    sql: "select name from matchas order by deliciousness desc limit 1",
    answer:
      "[Daigyo Shizuku](https://us.theroasterspack.com/collections/matcha/products/daigyo-shizuku) is my favorite so far.",
  },
  {
    id: "musician",
    question: "Who's your favorite musician?",
    sql: "select name from musicians where band = 'Paramore' and hair = 'legendary'",
    answer: "Hayley Williams.",
  },
  {
    id: "fall-out-boy",
    question: "Did you really use machine learning on Fall Out Boy?",
    sql: "select era from fall_out_boy where eyeliner = 'heavy' order by song_title_length desc",
    answer:
      "Yes. I trained a model to classify their songs into two different eras, and Rutgers actually published the paper. I also wrote stochastic gradient descent from scratch.",
    links: [
      {
        text: "Paper",
        url: "https://arestyrurj.libraries.rutgers.edu/index.php/arestyrurj/article/view/232",
      },
      { text: "Code", url: "https://github.com/Ho1yShif/FOB_LR_public" },
    ],
  },
  {
    id: "fun",
    question: "What do you do for fun?",
    sql: "select hobby from weekends where laptop = 'closed'",
    answer: "I read, write, sing, cook, bake, and travel.",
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

// The browser uses the names above. The scripts and tests use this export.
if (typeof module !== "undefined") {
  module.exports = {
    LINK_LABELS,
    PortfolioData,
    getFeatured,
    METRICS_UPDATED,
    CareerData,
    SubjectsTaughtData,
    Questions,
    SkillsData,
    FaqData,
    AcknowledgementsData,
  };
}
