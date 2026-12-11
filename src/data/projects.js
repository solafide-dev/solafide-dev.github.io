// Projects whose documentation is shown on the site. The guides themselves are not
// written here: scripts/pull-docs.mjs copies each repository's README and docs/ folder
// into projects/<slug>/. The order of the guides, and the line under each, come from the
// table of guides in the project's README.
export const projects = [
  {
    slug: 'sermon-index',
    name: 'Sermon Indexer',
    repo: 'solafide-dev/sermon-index',
    summary:
      "Turn a church's podcast or YouTube sermons into a free, searchable archive with transcripts, summaries and a Scripture index.",
  },
];
