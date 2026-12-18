// Our own words about each creed and confession, at /creeds-and-confessions/<slug>/.
//
// The four creeds are read on this site, in modern and original English; for each:
// `date`, `line` (one sentence for the list at /creeds-and-confessions/) and `intro` (a
// few plain sentences above the text).
//
// The seven confessions are not hosted (the maintainer's decision, 2026-12-18: "Replace
// it"). Each page is a short history and a link to read the confession in a church's own
// edition. For each: `title`, `kind`, `date`, `line`, `history` (paragraphs) and `read`,
// the link out: `href`, `before` (a line above the link, when one is needed) and `note`
// (what a reader should know about that edition).
//
// Written for a reader who has never met these documents. Every fact was checked against
// a source fetched on 2026-12-18 (Wikipedia's articles on each document and on the
// Westminster Assembly, Schaff's Creeds of Christendom at CCEL, and the publishers' own
// pages). Factual and neutral: no present-day church or group is named as in or out of the
// faith, nothing a text says is softened or argued with, and churches are not counted.
// Any quotation of a creed is in the words of the text as it is hosted here.

const PCA_NOTE =
  "This edition is the Presbyterian Church in America's own. It keeps the older English of the Westminster Assembly, with the American revisions.";
const URCNA_NOTE = "This edition is the United Reformed Churches in North America's own, in today's English.";

export const intros = {
  'apostles-creed': {
    date: '2nd century; final wording about 700',
    line: 'The oldest and shortest of the creeds, said at baptism and in worship.',
    intro:
      "The Apostles' Creed is a short summary of the Christian faith, arranged around the Father, the Son and the Holy Spirit. It was not written by the apostles: it grew out of the questions put to new believers at their baptism in the church at Rome in the second and third centuries, and is named for the apostles' teaching it sums up. It reached the form given here by about the eighth century. Churches have used it to teach the faith and to confess it together in worship.",
  },
  'nicene-creed': {
    date: '325; enlarged 381',
    line: 'The creed of the councils of Nicaea (325) and Constantinople (381), on the Son and the Spirit.',
    intro:
      'The Nicene Creed was first drawn up by the Council of Nicaea in 325, when bishops from across the Roman Empire met to answer the teaching that the Son of God was a created being. It confesses that the Son is "very God of very God, begotten, not made, being of one substance with the Father". The Council of Constantinople in 381 enlarged it, chiefly on the Holy Spirit, into the form most churches use. It is said in worship in many churches to this day.',
  },
  'chalcedonian-definition': {
    date: '451',
    line: 'The council of 451 on how Christ is one person, truly God and truly man.',
    intro:
      'The Definition of Chalcedon was agreed by the Council of Chalcedon, near Constantinople, in 451. It answers disputes of that time about how Jesus Christ can be both God and man, and confesses him as one person "to be acknowledged in two natures, inconfusedly, unchangeably, indivisibly, inseparably". It is not a creed for saying aloud in worship but a careful statement of what the church believes about Christ, and it sets the bounds within which later teaching about him has been written.',
  },
  'athanasian-creed': {
    date: 'about 500',
    line: 'A longer creed from the Latin church on the Trinity and the person of Christ.',
    intro:
      'The Athanasian Creed is a statement of the doctrine of the Trinity and of the person of Christ, written in Latin and known by its first words, Quicunque vult; in English, "Whosoever will be saved". It bears the name of Athanasius, the fourth-century bishop of Alexandria who defended the Nicene faith, but it was written later, probably in southern Gaul in the late fifth or sixth century. It sets out, step by step and with great care, that God is one in three persons and that Christ is both God and man.',
  },

  'westminster-confession': {
    title: 'The Westminster Confession of Faith',
    kind: 'Confession',
    date: '1646',
    line: 'The confession of the Westminster Assembly, in thirty-three chapters.',
    history: [
      'The Westminster Confession of Faith was written by the Westminster Assembly, a gathering of ministers and others that the English Parliament called together in 1643, during the English Civil War, to advise on the reform of the Church of England. It met at Westminster Abbey in London, and commissioners from the Church of Scotland took part. The Assembly began the confession in 1646 and sent it to Parliament at the end of that year. Parliament asked for the Scripture behind it, and the Assembly added references to Scripture in 1648.',
      'The Church of Scotland adopted the confession in 1647. In thirty-three chapters it sets out the whole of Christian doctrine: Scripture, God and his decree, creation and providence, the fall, Christ and salvation, the Christian life, the law, worship, marriage, the church and its sacraments, the civil magistrate, and the last judgement. The Assembly also wrote a Larger and a Shorter Catechism to teach the same faith, and the three together are called the Westminster Standards.',
      'Congregational churches in England adapted the confession as the Savoy Declaration in 1658, and English Baptists later adapted that in their own confession of 1677. American Presbyterians revised the chapters on the civil magistrate and on synods in 1788, so that the state should have no part in governing the church, and made further changes later. The confession remains the doctrinal standard of Presbyterian churches around the world.',
    ],
    read: {
      href: 'https://www.pcaac.org/bco/westminster-confession/',
      before:
        'This is the confession as American Presbyterians revised it, in 1788 and later; the original of 1646 differs, chiefly on the civil magistrate.',
      note: PCA_NOTE,
    },
  },
  'westminster-shorter-catechism': {
    title: 'The Westminster Shorter Catechism',
    kind: 'Catechism',
    date: '1647',
    line: 'One hundred and seven questions and answers for teaching the faith, especially to children.',
    history: [
      'The Westminster Shorter Catechism was written by the Westminster Assembly, the same gathering that wrote the Westminster Confession. The Assembly first tried to write a single catechism, and in January 1647 decided to write two instead, since what ministers needed and what children needed were very different. The Shorter Catechism was based on the Larger, and was meant for teaching the faith to children. Anthony Tuckney is thought to have shaped it more than anyone.',
      "A catechism teaches by question and answer, so that the answers can be learned and repeated. The Shorter Catechism has 107 questions. Its first asks what is the chief end of man. It goes on to what Scripture teaches about God and creation, about sin, and about Christ the Redeemer and what he gives, and then to the duty God requires: the Ten Commandments, faith and repentance, the Word, baptism and the Lord's Supper, and prayer, taught through the Lord's Prayer.",
      'The Assembly sent it to Parliament in November 1647 and added references to Scripture in April 1648. The Church of Scotland approved it in July 1648. It has been used to teach children in Presbyterian churches ever since, and is part of the doctrinal standards of the Presbyterian churches that hold the Westminster Confession.',
    ],
    read: {
      href: 'https://www.pcaac.org/bco/westminster-confession/westminster-shorter-catechism/',
      note: PCA_NOTE,
    },
  },
  'westminster-larger-catechism': {
    title: 'The Westminster Larger Catechism',
    kind: 'Catechism',
    date: '1647',
    line: 'One hundred and ninety-six questions and answers, for ministers teaching the faith in full.',
    history: [
      'The Westminster Larger Catechism was written by the Westminster Assembly, the same gathering that wrote the Westminster Confession. In January 1647 the Assembly decided to write two catechisms rather than one: a Shorter one for children, and this Larger one, meant to help ministers as they taught the faith to their congregations in preaching. It was finished first, and sent to Parliament in October 1647. References to Scripture were added in 1648.',
      "Its 196 questions and answers go into far more detail than the Shorter Catechism. The first five are on the chief and highest end of man, on God, and on Scripture as the Word of God. Then come God as Creator, sin, Christ the Redeemer and the benefits of his redemption; the duty God requires, set out through the Ten Commandments; the Word and the sacraments; and prayer, taught through the Lord's Prayer.",
      'The Church of Scotland adopted it in 1648. American Presbyterians adopted it in 1788 with a small change to one answer, and it remains part of the doctrinal standards of the Presbyterian churches that hold the Westminster Confession.',
    ],
    read: {
      href: 'https://www.pcaac.org/bco/westminster-confession/westminster-larger-catechism/',
      note: PCA_NOTE,
    },
  },
  'london-baptist-1689': {
    title: 'The Second London Baptist Confession of Faith',
    kind: 'Confession',
    date: '1677; endorsed 1689',
    line: 'The confession of the Particular Baptist churches of England and Wales.',
    history: [
      "The Second London Baptist Confession was written by English Baptists who held the Reformed teaching on salvation, known as Particular Baptists. It was first published in London in 1677, without its authors' names, under the title A Confession of Faith put forth by the Elders and Brethren of many Congregations of Christians, Baptized upon Profession of their Faith, in London and the Country. It is a revision of the Savoy Declaration of 1658, which English Congregationalists had made from the Westminster Confession, changed to set out Baptist convictions.",
      'In 1689 Parliament passed the Act of Toleration, and that September representatives of more than a hundred Baptist churches met in London and endorsed the confession, which is why it is known by that year. Its thirty-two chapters follow the Westminster Confession closely, often word for word. It differs chiefly on baptism, which it gives to those who profess faith, and on the church and its officers.',
      'In America the Philadelphia Baptist Association adopted it in 1742, with two added articles, as the Philadelphia Confession. Baptist churches around the world still hold the 1689 confession as the fullest statement of what they believe.',
    ],
    read: {
      href: 'https://www.the1689confession.com/',
      note:
        'This edition is published by Redeemer Fellowship, a Baptist church in St. Charles, Illinois. It keeps the older English of the confession, lightly updated in spelling and wording.',
    },
  },
  'belgic-confession': {
    title: 'The Belgic Confession',
    kind: 'Confession',
    date: '1561; revised 1619',
    line: 'Thirty-seven articles written by Guido de Brès for the Reformed churches of the Low Countries.',
    history: [
      'The Belgic Confession was written by Guido de Brès, a minister of the Reformed churches in the Low Countries, the lands that are now Belgium and the Netherlands. He prepared it in French in 1559, and it was first printed in 1561. In 1562 a copy was presented to King Philip II of Spain, who ruled those lands, in the hope of winning toleration for his Protestant subjects. De Brès died a martyr in 1567.',
      'Its name comes from the Latin Confessio Belgica; in the seventeenth century Belgica meant the whole of the Low Countries. In thirty-seven articles it confesses the Christian faith: God and how he is known, Scripture, the Trinity, creation and providence, the fall and sin, election, Christ and his work, justification and good works, the church and its government, the sacraments, the civil magistrate, and the last judgement.',
      'A synod at Antwerp revised it in 1566, and synods in the Netherlands adopted it in the years that followed. The Synod of Dort revised it again in 1618-1619 and made it one of the Three Forms of Unity, with the Heidelberg Catechism and the Canons of Dort. Many Reformed churches hold the Three Forms today, in the Netherlands, South Africa, Australia, North America and elsewhere.',
    ],
    read: {
      href: 'https://threeforms.org/the-belgic-confession/',
      note: URCNA_NOTE,
    },
  },
  'heidelberg-catechism': {
    title: 'The Heidelberg Catechism',
    kind: 'Catechism',
    date: '1563',
    line: "One hundred and twenty-nine questions and answers, arranged as fifty-two Lord's Days.",
    history: [
      'The Heidelberg Catechism was written at the command of Frederick III, ruler of the Electoral Palatinate in Germany, who wanted one form of Christian teaching for his lands, for teaching the young in school and church, and for pastors and schoolteachers to teach from. Zacharias Ursinus is commonly regarded as its main author, working with others at Heidelberg; Frederick himself wrote its preface. A synod at Heidelberg approved it, and it was published there, in German, in 1563.',
      "It has 129 questions and answers, divided into fifty-two Lord's Days so that a part can be taught every Sunday of the year. Its first question asks what is our only comfort in life and in death. It then has three parts: our misery, learned from God's law; our redemption, which explains the Apostles' Creed, faith, and the sacraments of baptism and the Lord's Supper; and our thankfulness, taught through the Ten Commandments and the Lord's Prayer.",
      'Synods in the Netherlands approved it from 1568, and the Synod of Dort made it one of the Three Forms of Unity in 1618-1619, requiring ministers to preach on a part of it each Sunday. Many Reformed churches of Dutch origin still do. It has been translated into many languages and is among the most widely read of the Reformed catechisms.',
    ],
    read: {
      href: 'https://threeforms.org/heidelberg-catechism/',
      note: URCNA_NOTE,
    },
  },
  'canons-of-dort': {
    title: 'The Canons of Dort',
    kind: 'Canons',
    date: '1618-1619',
    line: 'The judgement of the Synod of Dort on five disputed points of doctrine.',
    history: [
      'The Canons of Dort are the decisions of the Synod of Dort, a national synod of the Reformed churches of the Netherlands, which the Dutch government called together and which met in the city of Dordrecht in 1618 and 1619, with delegates from Reformed churches in other countries. After the death of Jacobus Arminius in 1609, his followers, the Remonstrants, set out five articles in 1610 that departed from the Belgic Confession they had sworn to teach. The synod was called to judge them.',
      "The Canons answer those five points under five heads of doctrine, the third and fourth taken together: God's choosing, Christ's death and the redemption it brings, man's corruption and his conversion to God, and the perseverance of the saints. Each head sets out the doctrine in articles and then rejects the errors opposed to it, and a conclusion follows. They are not a full statement of the faith, only of the points in dispute. They were published in Latin on 6 May 1619.",
      'With the Belgic Confession and the Heidelberg Catechism they make up the Three Forms of Unity, which many Reformed churches hold today, in the Netherlands, South Africa, Australia, North America and elsewhere.',
    ],
    read: {
      href: 'https://threeforms.org/canons-of-dort/',
      note: URCNA_NOTE,
    },
  },
};
