/**
 * Bible verses from Philippians 3 study - Enemies of the Cross
 * KJV only. Korean from 흠정역 한글성경전서 (Korean Revised Version)
 */

export interface BibleVerse {
  ref: string
  kjv: string
  kor: string
}

export interface VerseCategory {
  id: string
  title: string
  description: string
  verses: BibleVerse[]
}

export const verseCategories: VerseCategory[] = [
  {
    id: 'philippians-3',
    title: 'Philippians 3 — Enemies of the Cross',
    description: 'The main passage: following Paul, marking the right walkers, and identifying enemies of the cross of Christ.',
    verses: [
      {
        ref: 'Philippians 3:14',
        kjv: 'I press toward the mark for the prize of the high calling of God in Christ Jesus.',
        kor: '나는 그리스도 예수 안에 있는 하나님의 부르심의 상을 위하여 표를 향하여 달려가노라.',
      },
      {
        ref: 'Philippians 3:17',
        kjv: 'Brethren, be followers together of me, and mark them which walk so as ye have us for an ensample.',
        kor: '형제들아, 너희는 함께 나를 본받으라. 또 우리로 본을 삼은 것 같이 그대로 행하는 자들을 보이라.',
      },
      {
        ref: 'Philippians 3:18',
        kjv: 'For many walk, of whom I have told you often, and now tell you even weeping, that they are the enemies of the cross of Christ:',
        kor: '내가 여러 번 너희에게 말하였거니와 이제도 눈물을 흘리며 말하노니, 여러 사람들이 그리스도 십자가의 원수로 행하느니라.',
      },
      {
        ref: 'Philippians 3:19',
        kjv: 'Whose end is destruction, whose God is their belly, and whose glory is in their shame; who mind earthly things.',
        kor: '저희의 마침은 멸망이요, 저희의 신은 배요, 그 영광은 저희의 부끄러움에 있고, 땅의 일을 생각하는 자라.',
      },
      {
        ref: 'Philippians 3:20',
        kjv: 'For our conversation is in heaven; from whence also we look for the Saviour, the Lord Jesus Christ:',
        kor: '우리의 시민권은 하늘에 있음이라. 거기로서 우리가 구원하는 자 곧 주 예수 그리스도를 기다리노니',
      },
      {
        ref: 'Philippians 3:21',
        kjv: 'Who shall change our vile body, that it may be fashioned like unto his glorious body, according to the working whereby he is able even to subdue all things unto himself.',
        kor: '그가 만물을 자기에게 복종하게 하실 수 있는 능력의 역사대로 우리의 낮은 몸을 자기 영광의 몸의 형체와 같게 변역하시리라.',
      },
    ],
  },
  {
    id: 'mark-divisions',
    title: 'Romans 16 — Mark Them, Avoid Divisions',
    description: 'Identifying those who cause divisions and offences contrary to the doctrine.',
    verses: [
      {
        ref: 'Romans 16:17',
        kjv: 'Now I beseech you, brethren, mark them which cause divisions and offences contrary to the doctrine which ye have learned; and avoid them.',
        kor: '형제들아, 내가 너희를 권하노니 너희가 배운 교훈을 거스려 분쟁과 거치는 것을 일으키는 자들을 살피고 저희에게서 떠나라.',
      },
      {
        ref: 'Romans 16:18',
        kjv: 'For they that are such serve not our Lord Jesus Christ, but their own belly; and by good words and fair speeches deceive the hearts of the simple.',
        kor: '이러한 자들은 우리 주 그리스도 예수를 섬기지 아니하고 자기 배만 섬기나니 번조한 말과 아첨으로 순전한 자들의 마음을 미혹하느니라.',
      },
      {
        ref: 'Romans 16:25',
        kjv: 'Now to him that is of power to stablish you according to my gospel, and the preaching of Jesus Christ, according to the revelation of the mystery, which was kept secret since the world began.',
        kor: '그는 능히 너희를 굳게 하실 자시니 이는 나의 복음과 예수 그리스도를 전파함으로 영세 전부터 감취었다가 지금 나타내신 비밀의 계시를 따름이니',
      },
      {
        ref: '2 Thessalonians 3:14',
        kjv: 'And if any man obey not our word by this epistle, note that man, and have no company with him, that he may be ashamed.',
        kor: '누구든지 우리의 이 편지로 말하는 말을 순종치 아니하거든 그 사람을 지적하여 사귀지 말고 그로 하여금 부끄러움을 느끼게 하라.',
      },
      {
        ref: '2 Thessalonians 3:15',
        kjv: 'Yet count him not as an enemy, but admonish him as a brother.',
        kor: '그러나 원수로 여기지 말고 형제 같이 권하라.',
      },
    ],
  },
  {
    id: 'foundation-temple',
    title: '1 Corinthians 3 — Foundation, Temple, Judgment',
    description: 'The mystery as foundation, building materials, and destruction for defiling the temple.',
    verses: [
      {
        ref: '1 Corinthians 3:5',
        kjv: 'Who then is Paul, and who is Apollos, but ministers by whom ye believed, even as the Lord gave to every man?',
        kor: '그런즉 바울은 누구며 아볼로는 누구냐? 너희로 하여금 믿게 한 자들이니 각각 주께서 주신 대로라.',
      },
      {
        ref: '1 Corinthians 3:9',
        kjv: 'For we are labourers together with God: ye are God\'s husbandry, ye are God\'s building.',
        kor: '우리는 하나님과 함께 일하는 자들이요 너희는 하나님의 밭이요 하나님의 건물이니라.',
      },
      {
        ref: '1 Corinthians 3:10',
        kjv: 'According to the grace of God which is given unto me, as a wise masterbuilder, I have laid the foundation, and another buildeth thereon. But let every man take heed how he buildeth thereupon.',
        kor: '내게 주신 하나님의 은혜를 따라 내가 지혜로운 건축자가 되어 터를 닦았고 다른 이가 그 위에 세우나니 각각 어떻게 그 위에 세우는지 살펴 볼지어다.',
      },
      {
        ref: '1 Corinthians 3:12',
        kjv: 'Now if any man build upon this foundation gold, silver, precious stones, wood, hay, stubble;',
        kor: '만일 누구든지 그 터 위에 금이나 은이나 보석이나 나무나 풀이나 짚으로 지으면',
      },
      {
        ref: '1 Corinthians 3:13',
        kjv: 'Every man\'s work shall be made manifest: for the day shall declare it, because it shall be revealed by fire; and the fire shall try every man\'s work of what sort it is.',
        kor: '각각 그 공력이 나타날지니 그 날이 공력을 밝히리니 이는 불로 나타내고 불이 각 사람의 공력이 어떠한 것을 시험할 것임이라.',
      },
      {
        ref: '1 Corinthians 3:14',
        kjv: 'If any man\'s work abide which he hath built thereupon, he shall receive a reward.',
        kor: '그의 지은 공력이 그대로 있으면 상을 받고',
      },
      {
        ref: '1 Corinthians 3:15',
        kjv: 'If any man\'s work shall be burned, he shall suffer loss: but he himself shall be saved; yet so as by fire.',
        kor: '그의 공력이 불타면 해를 받으리라 그러나 자기로서는 구원을 받되 불 가운데서와 같이 받으리라.',
      },
      {
        ref: '1 Corinthians 3:16',
        kjv: 'Know ye not that ye are the temple of God, and that the Spirit of God dwelleth in you?',
        kor: '너희가 하나님의 성전인 줄과 하나님의 성령이 너희 안에 거하시는 줄을 알지 못하느냐?',
      },
      {
        ref: '1 Corinthians 3:17',
        kjv: 'If any man defile the temple of God, him shall God destroy; for the temple of God is holy, which temple ye are.',
        kor: '누구든지 하나님의 성전을 더럽히면 하나님이 그 사람을 멸하시리라 하나님의 성전은 거룩하니 너희가 곧 그 성전이니라.',
      },
      {
        ref: '1 Corinthians 6:19',
        kjv: 'What? know ye not that your body is the temple of the Holy Ghost which is in you, which ye have of God, and ye are not your own?',
        kor: '너희 몸이 너희 안에 거하시는 성령의 전인 줄을 알지 못하느냐 이 성령은 하나님께로부터 오셨고 너희는 너희의 것이 아니라',
      },
    ],
  },
  {
    id: 'faithfulness-vessels',
    title: '2 Timothy 2 — Faithfulness, Foundation, Vessels',
    description: 'God\'s faithfulness, the sure foundation, and vessels of honor.',
    verses: [
      {
        ref: '2 Timothy 2:13',
        kjv: 'If we believe not, yet he abideth faithful: he cannot deny himself.',
        kor: '우리가 믿지 않을지라도 그는 오히려 충성되시리니 자기를 부인하실 수 없음이라.',
      },
      {
        ref: '2 Timothy 2:19',
        kjv: 'Nevertheless the foundation of God standeth sure, having this seal, The Lord knoweth them that are his. And, Let every one that nameth the name of Christ depart from iniquity.',
        kor: '그러나 하나님의 견고한 터는 서 있고 그 인침이 있어 일렀으되 주께서 자기 백성을 아신다 하시고 또 그리스도의 이름을 부르는 자는 다 불의에서 떠날지어다 하였느니라.',
      },
      {
        ref: '2 Timothy 2:20',
        kjv: 'But in a great house there are not only vessels of gold and of silver, but also of wood and of earth; and some to honour, and some to dishonour.',
        kor: '큰 집에는 금과 은의 그릇이 있을 뿐 아니요 나무와 질그릇도 있어 귀히 쓰는 것과 천히 쓰는 것이 있나니',
      },
      {
        ref: '2 Timothy 2:21',
        kjv: 'If a man therefore purge himself from these, he shall be a vessel unto honour, sanctified, and meet for the master\'s use, and prepared unto every good work.',
        kor: '그런즉 누구든지 이 속에서 자기를 깨끗하게 하면 귀히 쓰는 그릇이 되어 거룩하고 주인의 쓰심에 합당하며 모든 선한 일에 예비됨이니라.',
      },
    ],
  },
  {
    id: 'grace-good-works',
    title: 'Ephesians 2 — Grace, Salvation, Good Works',
    description: 'Saved by grace through faith, created unto good works.',
    verses: [
      {
        ref: 'Ephesians 2:8',
        kjv: 'For by grace are ye saved through faith; and that not of yourselves: it is the gift of God:',
        kor: '너희는 그 은혜로 말미암아 믿음으로 말미암아 구원을 받았나니 이것은 너희에게서 난 것이 아니요 하나님의 선물이니',
      },
      {
        ref: 'Ephesians 2:9',
        kjv: 'Not of works, lest any man should boast.',
        kor: '행위에서 난 것이 아니니 이는 누구든지 자랑하지 못하게 함이라.',
      },
      {
        ref: 'Ephesians 2:10',
        kjv: 'For we are his workmanship, created in Christ Jesus unto good works, which God hath before ordained that we should walk in them.',
        kor: '우리는 그의 만드신 바라 그리스도 예수 안에서 착한 일을 위하여 지으심을 받은 자니 이 일은 하나님이 전에 예비하사 우리로 그 가운데서 행하게 하려 하심이니라.',
      },
    ],
  },
  {
    id: 'paul-life-gospel',
    title: "Paul's Life & Gospel — Galatians, Acts",
    description: "Paul crucified with Christ, gospel by revelation, Arabia.",
    verses: [
      {
        ref: 'Galatians 2:20',
        kjv: 'I am crucified with Christ: nevertheless I live; yet not I, but Christ liveth in me: and the life which I now live in the flesh I live by the faith of the Son of God, who loved me, and gave himself for me.',
        kor: '내가 그리스도와 함께 십자가에 못 박혔나니 그런즉 이제는 내가 살아 있지 아니하고 오직 그리스도께서 내 안에 계시도다 내가 이제 육신 안에 사는 것은 나를 사랑하사 나를 위하여 자기 몸을 버리신 하나님의 아들의 믿음 안에서 사는 것이라.',
      },
      {
        ref: 'Galatians 1:11',
        kjv: 'But I certify you, brethren, that the gospel which was preached of me is not after man.',
        kor: '형제들아 내가 너희에게 알게 하노니 내가 전한 복음은 사람에게서 난 것이 아니니',
      },
      {
        ref: 'Galatians 1:12',
        kjv: 'For I neither received it of man, neither was I taught it, but by the revelation of Jesus Christ.',
        kor: '나는 그것을 사람에게서 받지도 아니하였고 배우지도 아니하였고 오직 예수 그리스도의 계시로 말미암은 것이라.',
      },
      {
        ref: 'Galatians 1:17',
        kjv: 'Neither went I up to Jerusalem to them which were apostles before me; but I went into Arabia, and returned again unto Damascus.',
        kor: '내가 또한 나보다 먼저 사도된 자들에게 나아가지 아니하고 아라비아로 갔다가 다시 다메섹으로 돌아왔으며',
      },
    ],
  },
  {
    id: 'form-doctrine',
    title: 'Romans — Form of Doctrine, Spirit, Israel',
    description: 'Form of doctrine, Spirit of Christ, provoking Israel.',
    verses: [
      {
        ref: 'Romans 6:17',
        kjv: 'But God be thanked, that ye were the servants of sin, but ye have obeyed from the heart that form of doctrine which was delivered you.',
        kor: '찬송하리로다 너희가 본래 죄의 종이더니 너희에게 전하여 준 바 교훈의 본을 마음으로 순종하여',
      },
      {
        ref: 'Romans 8:9',
        kjv: 'But ye are not in the flesh, but in the Spirit, if so be that the Spirit of God dwell in you. Now if any man have not the Spirit of Christ, he is none of his.',
        kor: '만약 하나님의 영이 너희 안에 거하시면 너희가 육체에 있지 아니하고 영에 있나니 누구든지 그리스도의 영이 없으면 그리스도의 사람이 아니니라.',
      },
      {
        ref: 'Romans 11:11',
        kjv: 'I say then, Have they stumbled that they should fall? God forbid: but rather through their fall salvation is come unto the Gentiles, for to provoke them to jealousy.',
        kor: '그러므로 내가 말하노니 그들이 넘어지기 위하여 넘어졌느냐 그럴 수 없느니라 도리어 그들의 넘어짐으로 구원이 이방인에게 이르러 이스라엘로 시기나게 함이니라.',
      },
      {
        ref: 'Romans 11:12',
        kjv: 'Now if the fall of them be the riches of the world, and the diminishing of them the riches of the Gentiles; how much more their fulness?',
        kor: '그들의 넘어짐이 세상의 부요가 되고 그들의 쇠퇴가 이방인의 부요가 되었거든 하물며 그들의 충만함은 어떠하리요.',
      },
    ],
  },
  {
    id: 'colossians-titus',
    title: 'Colossians & Titus — Teaching, Good Works',
    description: 'Warning every man, maintaining good works.',
    verses: [
      {
        ref: 'Colossians 1:28',
        kjv: 'Whom we preach, warning every man, and teaching every man in all wisdom; that we may present every man perfect in Christ Jesus.',
        kor: '우리가 그를 전파하여 각 사람을 권하고 모든 지혜로 각 사람을 가르쳐 그리스도 예수 안에서 온전한 자로 세우려 하노라.',
      },
      {
        ref: 'Titus 3:8',
        kjv: 'This is a faithful saying, and these things I will that thou affirm constantly, that they which have believed in God might be careful to maintain good works. These things are good and profitable unto men.',
        kor: '이 말이 미쁘도다 원컨대 네가 이 여러 것에 대하여 확언하여야 하리니 이는 하나님을 믿는 자들로 하여금 선한 일을 힘쓰게 하려 함이라 이것이 좋고 사람에게 유익하니라.',
      },
    ],
  },
]
