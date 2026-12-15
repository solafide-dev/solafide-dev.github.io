// Projects whose documentation is shown on the site. The guides themselves are not
// written here: scripts/pull-docs.mjs copies each repository's README and docs/ folder
// into projects/<slug>/. The README is the project's front page on the site. The order
// of the guides, the group each is in, and the line under each come from the tables of
// guides in that README.
export const projects = [
  {
    slug: 'sermon-kit',
    name: 'Sermon Kit',
    repo: 'solafide-dev/sermon-kit',
    summary:
      "A free kit for everything a church does with a sermon once it has been preached: level it, transcribe it, summarize it, make a slide and a video, post it, and build a searchable website of every sermon. Designed for an AI agent to run, and just as usable by hand.",
  },
];
