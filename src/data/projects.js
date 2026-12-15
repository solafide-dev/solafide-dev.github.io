// Projects whose documentation is shown on the site. The guides themselves are not
// written here: scripts/pull-docs.mjs copies each project's README and docs/ folder
// into projects/<slug>/. The README is the project's front page on the site. The order
// of the guides, the group each is in, and the line under each come from the tables of
// guides in that README.
//
// `path` is the folder of the repository the project lives in: '' for the top, or a
// folder such as 'products/sermon-index' for a product that ships inside another
// project's repository. `start` is the guide the front page sends a newcomer to.
export const projects = [
  {
    slug: 'sermon-kit',
    name: 'Sermon Kit',
    repo: 'solafide-dev/sermon-kit',
    path: '',
    start: 'start',
    summary:
      "A free kit for everything a church does with a sermon once it has been preached: level it, transcribe it, summarize it, make a slide and a video, post it, and keep the data a sermon website is built from. Designed for an AI agent to run, and just as usable by hand.",
  },
  {
    slug: 'sermon-indexer',
    name: 'Sermon Indexer',
    repo: 'solafide-dev/sermon-kit',
    path: 'products/sermon-index',
    start: 'beside-what-you-have',
    summary:
      "A free website of every sermon a church has preached: search every word, read along while listening, and browse by book of the Bible, topic and speaker. It ships with Sermon Kit, and requires the data Sermon Kit builds.",
  },
];
