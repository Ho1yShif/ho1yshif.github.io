// Questions on the first screen. Each answer function must return what its SQL describes.
// A result has text, a link, or both.
export const heroQuestions = [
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
