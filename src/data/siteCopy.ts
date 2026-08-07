export const siteCopy = {
  metadata: {
    homeTitle: 'Masta Dan — Creative Team',
    homeDescription:
      'Masta Dan — a Hong Kong creative team making original characters, stories and joyful things.',
    aboutTitle: 'About us — Masta Dan',
    aboutDescription: 'Meet Masta Dan, an eight-person creative team from Hong Kong.',
  },
  brand: {
    english: 'Masta Dan',
    traditionalChinese: '[TC copy pending]',
  },
  navigation: {
    home: 'Home',
    about: 'About us',
    shopping: 'Shopping',
    contacts: 'Contacts',
    apps: 'Apps',
    comingSoon: 'Soon',
  },
  hero: {
    traditionalChinese: '[TC copy pending]',
    titleFirst: 'MASTA',
    titleSecond: 'DAN',
    note: 'Catching up (progress)…',
    since: 'Since 2025',
    image: 'assets/images/hero/home-hero.png',
    imageAlt: 'The Masta Dan character team',
  },
  homeAbout: {
    heading: 'About us',
    traditionalChinese: [
      '「大家好！我哋係2025年正式成立嘅「大師團進度討伐組」，有8位成員。上年大家亦參展過 CP、RG 等同人活動，留下咗好多成果同回憶！今年，我哋決定拓展創作範圍，推出更多新嘅同人本同商品。快啲嚟睇下我哋嘅IG，追蹤我哋最新嘅動向！',
      '我哋會持續更新新內容，包括創作過程、活動花絮同限定商品預告！好多謝大家一直以嚟嘅支持同鼓勵，令我哋可以繼續創作更多充滿驚喜嘅作品。希望大家繼續陪住我哋，一齊創造更多美好回憶！」',
    ],
  },
  members: {
    heading: 'Members',
  },
  catalogue: {
    kicker: 'Future shop',
    heading: 'Catalogue preview',
    body:
      'This section reserves the product-card rhythm for the Shopify phase. Products, prices and checkout are intentionally not live yet.',
  },
  contact: {
    heading: 'Contacts',
    body: '追蹤我哋！睇下我哋下一站會去邊，仲有新品進度同最新消息 (｡•̀ᴗ-)✧',
    followLabel: 'Follow us',
    emailLabel: 'Email us',
    email: 'masterdlnm2025@gmail.com',
    emailUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=masterdlnm2025%40gmail.com',
  },
  about: {
    eyebrow: 'Our small but mighty party',
    heading: 'About Masta Dan',
    intro: 'Eight makers. Many characters. One shared determination to turn delightful ideas into real things.',
    storyKicker: 'Our story',
    storyHeading: 'A creative group in progress',
    storyLead:
      'Masta Dan began in 2025 as a team of creators with different disciplines and one shared world of ideas.',
    storyBody: [
      'This space is ready for the group’s final bilingual introduction. It can hold the origin story, event experience, creative philosophy and a link to the team Instagram without changing the layout.',
      'As the project grows, this page will remain the human side of the site: who makes the work, why it exists and what everyone brings to the party.',
    ],
    traditionalChinese: '[TC copy pending]',
  },
  cta: {
    kicker: 'Still curious?',
    heading: 'Come catch up with us.',
    body: 'New work, event notes and shop updates will appear here as the project develops.',
    label: 'Find us online',
  },
  footer: {
    socialLabel: 'Our social media',
    contactLabel: 'Contact us',
    message: 'Thank you for watching',
    copyrightSuffix: 'Masta Dan. Work in progress, happily.',
  },
} as const;

export type SiteCopy = typeof siteCopy;
