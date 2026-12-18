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
    slug: 'church-kit',
    name: 'ChurchKit',
    repo: 'solafide-dev/church-kit',
    path: '',
    start: 'start',
    summary:
      "A free kit that lets an AI agent do the work around a church's ministry the same way every week, beginning with the sermon: level it, transcribe it, summarize it, make a slide and a video, post it, and keep the data a sermon website is built from. Every outside system the work reaches has a described way in. Just as usable by hand. It was called Sermon Kit until version 0.5.",
  },
  {
    slug: 'sermon-indexer',
    name: 'Sermon Indexer',
    repo: 'solafide-dev/church-kit',
    path: 'products/sermon-index',
    start: 'beside-what-you-have',
    summary:
      "A free website of every sermon a church has preached: search every word, read along while listening, and browse by book of the Bible, topic and speaker. It ships with ChurchKit, and requires the data ChurchKit builds.",
  },
];
