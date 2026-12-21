// Projects whose documentation is shown on the site. The guides themselves are not
// written here: scripts/pull-docs.mjs copies each project's README and docs/ folder
// into projects/<slug>/. The README is the project's front page on the site. The order
// of the guides, the group each is in, and the line under each come from the tables of
// guides in that README.
//
// `path` is the folder of the repository the project lives in: '' for the top, or a
// folder such as 'products/sermon-index' for a product that ships inside another
// project's repository. `start` is the guide the front page sends a newcomer to (leave
// it out for a project with no guides). `summary` is the page's description for search
// engines.
//
// For the welcome page (src/pages/index.astro): `group` is the key of the group in
// `groups` below that the project's card is shown under, `card` is what the card says,
// `status` is 'available', 'early' or 'building' (see `statuses`), and `links` are
// extra links on the card (a download, a live site).
//
// `guides: false` means only the README is copied: the project's docs/ folder holds
// notes for the people building it, not guides for the people using it.
export const projects = [
  {
    slug: 'church-kit',
    name: 'ChurchKit',
    repo: 'solafide-dev/church-kit',
    path: '',
    start: 'start',
    group: 'week',
    status: 'available',
    card:
      "A kit a church copies and owns. It lets an AI agent, or a person, do the work around each sermon the same way every week: level the recording, transcribe it, summarize it, make a slide and a video, and post it.",
    summary:
      "A free kit that lets an AI agent do the work around a church's ministry the same way every week, beginning with the sermon: level it, transcribe it, summarize it, make a slide and a video, post it, and keep the data a sermon website is built from. Every outside system the work reaches has a described way in. Just as usable by hand. It was called Sermon Kit until version 0.5.",
  },
  {
    slug: 'sermon-indexer',
    name: 'Sermon Indexer',
    repo: 'solafide-dev/church-kit',
    path: 'products/sermon-index',
    start: 'beside-what-you-have',
    group: 'week',
    status: 'available',
    card:
      "A website of every sermon a church has preached: search every word, read along while listening, and browse by book of the Bible, topic and speaker. It ships with ChurchKit and is built from its data.",
    summary:
      "A free website of every sermon a church has preached: search every word, read along while listening, and browse by book of the Bible, topic and speaker. It ships with ChurchKit, and requires the data ChurchKit builds.",
  },
  {
    slug: 'vivavox',
    name: 'VivaVox',
    repo: 'solafide-dev/vivavox',
    path: '',
    group: 'service',
    status: 'early',
    card:
      "A small audio recorder for Windows, macOS and Linux that other software can start and stop. The first slide of the sermon can begin the recording, and the next item can end it.",
    links: [{ label: 'Download', href: 'https://github.com/solafide-dev/vivavox/releases' }],
    summary:
      "A free, small audio recorder for Windows, macOS and Linux with an HTTP API, so a person or another program, such as FreeShow, can start and stop recordings.",
  },
  {
    slug: 'exauditu',
    name: 'ExAuditu',
    repo: 'solafide-dev/exauditu',
    path: '',
    group: 'service',
    status: 'building',
    card:
      "Listens to live audio, transcribes it on the church's own computer, and acts on what is spoken, beginning with showing a Bible passage when the preacher names it. The part that recognises Bible references is built; live transcription comes next.",
    summary:
      "A free tool that listens to live audio, transcribes it locally, and triggers actions from what is spoken, beginning with Bible references named during a sermon.",
  },
  {
    // Not 'study': GitHub gives solafide.dev/study/ to the Study repository's own
    // site, which sends it on to study.solafide.dev, so a page there is never seen.
    slug: 'about-study',
    name: 'Study',
    repo: 'solafide-dev/study',
    path: '',
    guides: false,
    group: 'scripture',
    status: 'early',
    card:
      "An interlinear study site: the Hebrew, Aramaic or Greek behind the English, each word's form and Strong's number, everywhere else it is used, and the verse in three translations. No accounts, no ads, no tracking.",
    links: [{ label: 'Open Study', href: 'https://study.solafide.dev' }],
    summary:
      "A free interlinear study tool for the Bible, built from public-domain and open data: the Hebrew, Aramaic or Greek behind the English, word by word.",
  },
  {
    slug: 'scriptorium',
    name: 'Scriptorium',
    repo: 'solafide-dev/scriptorium',
    path: '',
    group: 'developers',
    status: 'building',
    card:
      "A Rust library and command-line tool that reads a Bible file in USFM, USX, OSIS, Zefania or SWORD and gives back the same books, chapters and verses, as JSON or plain text.",
    summary:
      "A free Rust library and command-line tool that reads Bible files in USFM, USX, OSIS, Zefania and SWORD into one model, as JSON or plain text.",
  },
];

// The groups of cards on the welcome page, in order: what a visitor came for.
export const groups = [
  { key: 'week', name: "For the church's week" },
  { key: 'service', name: 'For the service' },
  { key: 'scripture', name: 'For studying Scripture' },
  { key: 'developers', name: 'For developers' },
];

// What a card's status says.
export const statuses = {
  available: 'Available',
  early: 'Early release',
  building: 'In development',
};

// Smaller libraries, listed under "For developers" on the welcome page with a link to
// GitHub. They have no pages on this site.
export const libraries = [
  {
    name: 'Gobible',
    href: 'https://github.com/solafide-dev/gobible',
    about: 'A Go library for working with the Bible: load translations, look up references, search the text.',
  },
  {
    name: 'August',
    href: 'https://github.com/solafide-dev/august',
    about: 'A Go library that stores data as folders of readable JSON, YAML or XML files.',
  },
];
