export type MenuItem = {
  name: string;
  href: string;
};

const host = window.location.host;

export const API_URL = host.includes('localhost')
  ? 'http://localhost:9000'
  : `http://${host}/api`;

export const PAGES: MenuItem[] = [
  { name: 'About', href: '/about' },
  // { name: 'Contacts', href: '/contacts' },
  // { name: 'Price', href: '/price' },
  { name: 'Terms&Price', href: '/terms' },
  // { name: 'Blog', href: '/blog' },
  { name: 'Portfolio', href: '/portfolio' },
];

export const CONTACTS = {
  email: 'ekaterina.alexandrova13@gmail.com',
  instagram: 'aleksandrova_retouch',
  telegram: '',
};

export const PORTFOLIO_MENU_ITEMS: MenuItem[] = [
  { name: 'Overview', href: '/portfolio' },
  { name: 'Retouch', href: '' },
  { name: 'Blog', href: '' },
];

export const LOGO_NAME: string = 'ALEKSANDROVA RETOUCH';

export const IMPORTANT = {
  header: 'Important',
  unorderedList: [
    'My reputation is very important to me, so I guarantee that I publish your photos in my portfolio only with your consent, and do not distribute them to third parties.',
    ' We can also agree that I do not use the original photo, but only the result, if this is important to you.',
    `Average order lead time: 2-7 days. Terms depend on the amount of work, the workload of my schedule and holidays.`,
    'All orders are processed in the queue order.',
  ],
};

export const TERMS_OF_COOPERATION = {
  header: 'Terms Of Cooperation',
  unorderedList: [
    'I work on 100% prepayment. I send photos as soon as they are ready or all at once, as you prefer.',
    'Work using TS (technical specification) and references.',
    `If you do not have TS (technical specification), then I will help you in compiling, it's quick and easy.`,
    'I make a test photo with a watermark. If you like everything, then you pay for the order and I remove the watermark.',
  ],
};

export const WORK_STAGES = {
  header: 'Work stages',
  orderedList: [
    'You send original photos, reference and TS.',
    'We discuss the details: terms, prices, what needs to be worked out in the photo.',
    'After payment, I start work.',
    'We validate the completed photos.',
    'We make edits, according to TS, if necessary. If the edits were not discussed in TS, then they are paid separately.',
    'After the final agreement, I send a download link.',
  ],
};

export const EDITS = {
  header: 'Edits',
  orderedList: [
    'I make edits only within TS, and, of course, if I made mistakes.',
    'All additional edits that were not included in TS are paid separately, because it is an extra time and effort.',
    'Edits are accepted within 2-3 days, from the moment of receipt of the finished work.',
    'Editing time is 1-2 days.',
  ],
};

export const RETOUCH_TYPES = [
  {
    name: 'For beauty masters',
    order: 4,
    unorderedList: [
      'initial photo processing',
      'light plasticization',
      'skin cleansing (including facial hair, dodge&burn and/or frequency decomposition, removal of redness and parasitic shades on the skin)',
      'decorative elements drawing',
    ],
    cost: '2-4',
    currency: '$',
    suitableFor:
      'Suitable for permanent make-up masters, eyebrow artists, eyelash extension and lamination masters for high-quality packaging of social networks.',
  },
  {
    name: 'Catalog retouch',
    order: 3,
    unorderedList: [
      'initial photo processing',
      'complex plasticization',
      'deep skin retouching (detailed skin cleaning, including hairs on the face and body, dodge & burn and/or frequency decomposition, removal of redness and parasitic tone on the skin)',
      'background cleaning',
      'local color correction',
      'hair retouching (protruding hairs, gaps in the hairstyle)',
      'clothes retouching (wrinkles smoothing, stains removing)',
      'eye whites retouching and teeth whitening',
      'color correction according to the reference',
    ],
    cost: '3-7',
    currency: '$',
    suitableFor:
      'Such retouching is suitable for catalogs, marketplaces, social networks.',
  },
  {
    name: 'Beauty retouch',
    order: 2,
    unorderedList: [
      'initial photo processing',
      'complex face, body and hairstyle plasticing',
      'deep skin retouching (detailed cleaning of the skin, including hairs on the face and body, dodge & burn and/or frequency decomposition, removal of redness and parasitic tone on the skin)',
      'background cleaning',
      'local color correction (for example, bringing the face and hands to the same tint)',
      'hair retouching (removal of protruding hairs, drawing missing strands, adding flares to the hairstyle)',
      'make-up and manicure retouching (drawing eyelashes, eyebrows, manicure correction, full make-up correction)',
      'eye whites retouching and teeth whitening',
      'color correction according to the reference',
    ],
    cost: '9-13',
    currency: '$',
    suitableFor: `Can be used for magazines, ads for beauty salons or beauty brands, as well as for photographer's portfolio, make-up artist, stylist or model.`,
  },
  {
    name: 'Standard retouch',
    order: 1,
    unorderedList: [
      'initial photo processing',
      'face, body and hairstyle plasticing',
      'light hair retouching (removal of hair from the face and strongly protruding hairs from the hairstyle)',
      'deep skin retouching (cleansing, dodge&burn and/or frequency decomposition, redness removal)',
      'teeth whitening',
      'eye whites retouching (removal of redness), changing the color of the eyes',
      'retouching the background and clothes (removing small debris, large spots, simple small objects)',
      'color correction according to the reference',
    ],
    cost: '5-8',
    currency: '$',
    suitableFor:
      'Standard retouching is suitable mainly for portrait or half-length photographs. Also suitable for photo shoots, but the processing is more detailed than the basic one.',
  },
  {
    name: 'Basic retouching',
    order: 0,
    unorderedList: [
      'initial photo processing',
      'light plasticity of the face and body',
      'face and body cleaning from obvious defects',
      'skin tone easy alignment',
      'teeth whitening',
      'light retouching of the background and clothes (small details, obvious defects, dust particles)',
      'light color correction according to the reference',
    ],
    cost: '3-5',
    currency: '$',
    suitableFor:
      'Basic retouching is suitable for all types of photo shoots: studio, walking or shot on the phone. They can be individual or family, portrait or full-length.',
  },
  // {
  //   name: '',
  //   unorderedList: [

  //   ],
  //   cost: '',
  //   currency: '$',
  //   suitableFor: ''
  // }
];

export const ABOUT_ME_TEXT_PARTS = [
  `Welcome to my website. Here you can find portfolio and information about
cooperation and prices.`,
  `<br/>
<br/>
My name is Aleksandrova Ekaterina, I am
retoucher. I studied at the retouching school of Valeria
Yaskova at the basic level of retouching and an advanced level
of High-end beauty retouching.`,
  `     <br/>     
    <br/>     
I do retouching of portraits,
full-length and half-length photos, commercial and personal
filming, as well as simpler tasks. 
Just write to me and we will
discuss all the details.`,
  `      <br/>     
     <br/>     
How do I came to retouch? Since this is
no such discipline at the university, I don't get to it right
away. I have always aspired to a creative profession, because I don't
have a mathematical mindset. I often do photography. Arranged photo
shoots with friends, tried to process these photos using different
lessons on the youtube, and also tried to do food photos
because I love to cook.`,
  `<br/>
<br/>
But it became clear that these lessons
are not enough, they are not structural, not fundamental, you
don't know what to look for exactly. All this was like a
hobby. Therefore, I wanted to take courses, get support and
feedback, gain knowledge about the profession.`,
];
