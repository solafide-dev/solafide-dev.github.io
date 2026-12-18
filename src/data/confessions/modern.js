// The four creeds in today's English. These renderings are Sola Fide's own, made from the
// historic text on the same page (Schaff, 1877) and approved by the maintainer one at a
// time on 2026-12-18. They are shown above the historic text, never in place of it. Do not
// change a word of them without him: his decisions are recorded in the notes repository
// (notes/creeds-modern-english-draft.md).
//
// `paragraphs` is the rendering; `notes` are short lines shown under it.
const CATHOLIC =
  'The word "catholic" here means the whole church of Christ in every place and every age. It does not mean the Roman Catholic Church.';

export const modern = {
  'apostles-creed': {
    paragraphs: [
      'I believe in God the Father Almighty, Maker of heaven and earth.',
      'And in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit and born of the Virgin Mary. He suffered under Pontius Pilate, was crucified, died, and was buried. He descended into death. On the third day he rose from the dead. He ascended into heaven and sits at the right hand of God the Father Almighty. From there he will come to judge the living and the dead.',
      'I believe in the Holy Spirit, the holy catholic church, the communion of saints, the forgiveness of sins, the resurrection of the body, and the life everlasting. Amen.',
    ],
    notes: [CATHOLIC],
  },
  'nicene-creed': {
    paragraphs: [
      'I believe in one God, the Father Almighty, Maker of heaven and earth, and of all things visible and invisible.',
      'And in one Lord Jesus Christ, the only-begotten Son of God, begotten of the Father before all ages; God from God, Light from Light, true God from true God; begotten, not made; of one substance with the Father; through whom all things were made. For us and for our salvation he came down from heaven, was made flesh by the Holy Spirit of the Virgin Mary, and became man. He was crucified for us under Pontius Pilate; he suffered and was buried. On the third day he rose again, according to the Scriptures. He ascended into heaven and sits at the right hand of the Father. He will come again with glory to judge the living and the dead, and his kingdom will have no end.',
      'And I believe in the Holy Spirit, the Lord and Giver of life, who proceeds from the Father and the Son, who with the Father and the Son together is worshiped and glorified, who spoke by the prophets. And I believe in one holy catholic and apostolic church. I acknowledge one baptism for the forgiveness of sins, and I look for the resurrection of the dead and the life of the world to come. Amen.',
    ],
    notes: [CATHOLIC],
  },
  'chalcedonian-definition': {
    paragraphs: [
      'Following the holy fathers, then, we all with one voice teach people to confess one and the same Son, our Lord Jesus Christ: the same perfect in deity and perfect in humanity; truly God and truly man, with a rational soul and a body; of one substance with the Father as to his deity, and of one substance with us as to his humanity; like us in all things, yet without sin; begotten of the Father before all ages as to his deity, and in these last days, for us and for our salvation, born of the Virgin Mary, the Mother of God, as to his humanity.',
      'He is one and the same Christ, Son, Lord, Only-begotten, to be acknowledged in two natures, without confusion, without change, without division, without separation. The difference between the natures is in no way taken away by their union. Rather, what belongs to each nature is kept, and both come together in one person and one subsistence. He is not parted or divided into two persons, but is one and the same Son, the only-begotten, God the Word, the Lord Jesus Christ; as the prophets from the beginning spoke of him, as the Lord Jesus Christ himself taught us, and as the creed of the holy fathers has handed down to us.',
    ],
    notes: [
      '"Mother of God" translates the Greek word Theotokos, which means "God-bearer". The council used it to confess that the child Mary bore is truly God.',
    ],
  },
  // The historic text is set in forty-four numbered clauses, as it was sung. Here the same
  // clauses run on as paragraphs, so that it reads as prose.
  'athanasian-creed': {
    paragraphs: [
      'Whoever wants to be saved must, before all else, hold the catholic faith. Whoever does not keep this faith whole and undefiled will without doubt perish for ever.',
      'And the catholic faith is this: that we worship one God in Trinity, and Trinity in Unity, neither confusing the persons nor dividing the substance. For there is one person of the Father, another of the Son, and another of the Holy Spirit. But the Godhead of the Father, of the Son and of the Holy Spirit is one, the glory equal, the majesty coeternal.',
      'Such as the Father is, such is the Son, and such is the Holy Spirit. The Father is uncreated, the Son is uncreated, and the Holy Spirit is uncreated. The Father is infinite, the Son is infinite, and the Holy Spirit is infinite. The Father is eternal, the Son is eternal, and the Holy Spirit is eternal. And yet there are not three eternals, but one eternal, just as there are not three uncreated or three infinites, but one uncreated and one infinite.',
      'In the same way the Father is almighty, the Son is almighty, and the Holy Spirit is almighty. And yet there are not three almighties, but one almighty. So the Father is God, the Son is God, and the Holy Spirit is God. And yet there are not three Gods, but one God. In the same way the Father is Lord, the Son is Lord, and the Holy Spirit is Lord. And yet there are not three Lords, but one Lord. For just as Christian truth compels us to confess each person by himself to be God and Lord, so the catholic religion forbids us to say that there are three Gods or three Lords.',
      'The Father was made by no one: he was neither created nor begotten. The Son is from the Father alone: not made, not created, but begotten. The Holy Spirit is from the Father and the Son: not made, not created, not begotten, but proceeding. So there is one Father, not three Fathers; one Son, not three Sons; one Holy Spirit, not three Holy Spirits.',
      'And in this Trinity none is before or after another; none is greater or less than another. But all three persons are coeternal and coequal with each other. So in all things, as has been said, the Unity in Trinity and the Trinity in Unity is to be worshiped. Whoever wants to be saved must therefore think of the Trinity in this way.',
      'It is also necessary for eternal salvation that he rightly believe the incarnation of our Lord Jesus Christ. For the right faith is that we believe and confess that our Lord Jesus Christ, the Son of God, is both God and man. He is God, of the substance of the Father, begotten before all ages; and he is man, of the substance of his mother, born in the world. He is perfect God and perfect man, with a rational soul and human flesh. He is equal to the Father as to his deity, and less than the Father as to his humanity.',
      'Although he is God and man, he is not two, but one Christ. He is one, not by his deity being turned into flesh, but by his humanity being taken up into God. He is one altogether, not by a mixing of substance, but by unity of person. For as the rational soul and the flesh are one man, so God and man are one Christ.',
      'He suffered for our salvation, descended into death, and rose again from the dead on the third day. He ascended into heaven and sits at the right hand of God the Father Almighty. From there he will come to judge the living and the dead. At his coming all people will rise again with their bodies and will give an account of their own deeds. Those who have done good will go into everlasting life, and those who have done evil into everlasting fire.',
      'This is the catholic faith. Whoever does not believe it faithfully cannot be saved.',
    ],
    notes: [CATHOLIC],
  },
};
