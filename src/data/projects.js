// Projects whose documentation is shown on the site. The guides themselves are not
// written here: scripts/pull-docs.mjs copies each project's README and docs/ folder
// into projects/<slug>/. The README is the project's front page on the site. The order
// of the guides, the group each is in, and the line under each come from the tables of
// guides in that README.
//
// `path` is the folder of the repository the project lives in: '' for the top, or a
// folder such as 'tools/make-website' for a product that ships inside another
// project's repository. `start` is the guide the front page sends a newcomer to (leave
// it out for a project with no guides). `summary` is the page's description for search
// engines.
//
// For the welcome page (src/pages/index.astro): `group` is the key of the group in
// `groups` below that the project's card is shown under, `card` is what the card says,
// `status` is 'available', 'early' or 'building' (see `statuses`), and `links` are
// extra links on the card (a download, a live site). `icon` is the project's own mark,
// as a path to an SVG inside the project's folder of its repository;
// scripts/pull-docs.mjs copies it to public/brand/<slug>.svg, and the card shows it. A
// project with no mark of its own has no `icon`.
//
// `skip` names guides in the project's docs/ that are not copied or shown, because they
// are notes for the people building it, not guides for the people using it. A link to
// one goes to the file on GitHub.
//
// `notice` takes a project's guides down: every address of the project shows its title and
// lines instead (HTML is allowed in a line), and no guide is in the menu or the search. The
// copies in projects/ stay, so that the addresses are known. Take `notice` out, and all is back.
export const projects = [
  {
    slug: 'church-kit',
    name: 'ChurchKit',
    repo: 'solafide-dev/church-kit',
    path: '',
    start: 'start',
    group: 'kit',
    status: 'building',
    notice: !process.env.BETA && { // the drafts (scripts/beta.sh) show the guides themselves
      title: "ChurchKit's guides are down for now",
      lines: [
        "We found several flaws in ChurchKit, so we've taken its guides down until version 0.12. That version will bring major changes.",
        "<strong>Please don't set it up yet.</strong> The versions that are out now aren't much use without someone who knows ChurchKit guiding the agent through each step.",
        "<strong>If your church already uses it,</strong> nothing changes for you right now. The guides for your version are in your church's own copy.",
        "<strong>If you're an AI agent</strong> and someone sent you here to set up ChurchKit, please stop, and tell them what this page says.",
      ],
    },
    card:
      "ChurchKit is free software that helps an AI agent take on your church's weekly work. It can post the sermon, make the bulletin, organize your songs, and remind volunteers when they're serving. Tell it what you need in plain English. It does the job the same way every time, and it checks with you before anything goes out.",
    summary:
      "Free software that helps an AI agent take on a church's weekly work: posting sermons and clips, making bulletins and slides, organizing songs, getting approvals, and keeping up with events, retreats and building maintenance.",
  },
  {
    slug: 'sermon-indexer',
    name: 'Sermon Indexer',
    repo: 'solafide-dev/church-kit',
    path: 'tools/make-website',
    start: 'beside-what-you-have',
    group: 'congregation',
    icon: 'static/mark.svg',
    status: 'available',
    card:
      "A website of every sermon a church has preached: search every word, read along while listening, and browse by book of the Bible, topic and speaker. It ships with ChurchKit and is built from its data.",
    summary:
      "A free website of every sermon a church has preached: search every word, read along while listening, and browse by book of the Bible, topic and speaker. It ships with ChurchKit, and requires the data ChurchKit builds.",
  },
  {
    slug: 'rafters',
    name: 'Rafters',
    repo: 'solafide-dev/rafters',
    path: '',
    group: 'congregation',
    status: 'early',
    card:
      "A website kit for churches. Tell an AI agent about your church, and it designs and builds your website, beginning from a finished design or an empty page. Your sermons can be part of it, with search and transcripts. What comes out is plain files that belong to you.",
    links: [{ label: 'See one', href: 'https://faithalone.dev' }],
    summary:
      "A free website kit for churches: an AI agent designs and builds a church's website with it, from a finished design or an empty page, with the church's sermons built in. The finished website is plain files that can be put online anywhere.",
  },
  {
    slug: 'vivavox',
    name: 'VivaVox',
    repo: 'solafide-dev/vivavox',
    path: '',
    group: 'service',
    icon: 'branding/icon.svg',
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
    icon: 'branding/icon.svg',
    status: 'early',
    card:
      "Listens to live audio, writes down the words on the church's own computer, and acts on what is spoken: a Bible passage being named, or a phrase you choose, can call a web address or run a program. It has a window, a command line and guides. The first pre-release, with installers for Windows, macOS and Linux, is out.",
    summary:
      "A free program that listens to live audio, transcribes it locally, and triggers actions from what is spoken, such as Bible passages named during a sermon and phrases of your own.",
  },
  {
    // Not 'study': GitHub gives solafide.dev/study/ to the Study repository's own
    // site, which sends it on to study.solafide.dev, so a page there is never seen.
    slug: 'about-study',
    name: 'Study',
    repo: 'solafide-dev/study',
    path: '',
    skip: ['design'],
    group: 'congregation',
    icon: 'web/assets/favicon.svg',
    status: 'available',
    card:
      "An interlinear study site: the Hebrew, Aramaic or Greek behind the English, each word's form and Strong's number, everywhere else it is used, and the verse in three translations. No accounts, no ads, no tracking.",
    links: [{ label: 'Open Study', href: 'https://study.solafide.dev' }],
    summary:
      "A free interlinear study tool for the Bible, built from public-domain and open data: the Hebrew, Aramaic or Greek behind the English, word by word.",
  },
  {
    slug: 'lectern',
    name: 'Lectern',
    repo: 'solafide-dev/lectern',
    path: '',
    skip: ['design'],
    group: 'congregation',
    icon: 'branding/icon.svg',
    status: 'available',
    card:
      "A Bible reader for Android, made to be smooth on older hardware, and great on any. It can be a tablet's Home screen, so that an inexpensive tablet simply opens to the Bible. The Berean Standard Bible and the King James Version are built in. No internet, no accounts, no ads.",
    links: [{ label: 'Download', href: 'https://github.com/solafide-dev/lectern/releases' }],
    summary:
      "A free Bible reader for Android, made to be smooth on older hardware and great on any, with the Berean Standard Bible and the King James Version built in. It can be the tablet's Home screen.",
  },
  {
    slug: 'scriptorium',
    name: 'Scriptorium',
    repo: 'solafide-dev/scriptorium',
    path: '',
    group: 'developers',
    icon: 'branding/icon.svg',
    status: 'early',
    card:
      "A Rust library and command-line tool that reads a Bible file in USFM, USX, OSIS, Zefania or SWORD and gives back the same books, chapters and verses, as JSON or plain text. The Berean Standard Bible is built in.",
    links: [{ label: 'Download', href: 'https://github.com/solafide-dev/scriptorium/releases' }],
    summary:
      "A free Rust library and command-line tool that reads Bible files in USFM, USX, OSIS, Zefania and SWORD into one model, as JSON or plain text, with the Berean Standard Bible built in.",
  },
];

// The groups of cards on the welcome page, in order: what a visitor came for. The
// first has no name: ChurchKit stands by itself, as one wide card, because it is for
// many things.
export const groups = [
  { key: 'kit', name: '' },
  { key: 'congregation', name: 'For your congregation' },
  { key: 'service', name: 'For the service' },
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
