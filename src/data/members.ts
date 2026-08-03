export interface Member {
  id: string;
  name: string;
  traditionalChineseTitle: string;
  role: string;
  image: string;
  instagramUrl?: string;
}

/**
 * Member source of truth. Keep all nine entries unless the final team roster changes.
 * Add images under public/assets/images/members/ using the filenames below.
 */
export const members: Member[] = [
  {
    id: 'chowee',
    name: 'Chowee',
    traditionalChineseTitle: '熬夜砌稿大師',
    role: 'UI & Stall Designer & Production team',
    image: 'assets/images/members/chowee.png',
  },
  {
    id: 'yy',
    name: 'YY',
    traditionalChineseTitle: '厄災分心占卜大師',
    role: 'Collaboration & Production team',
    image: 'assets/images/members/yy.png',
  },
  {
    id: 'p-chan',
    name: 'P-Chan',
    traditionalChineseTitle: '尚興魷魚乾特工大師',
    role: 'Recorder & Production team',
    image: 'assets/images/members/p-chan.png',
  },
  {
    id: 'gerri',
    name: 'Gerri',
    traditionalChineseTitle: '女裝看板大師',
    role: 'Web Programmer & Production team',
    image: 'assets/images/members/gerri.png',
  },
  {
    id: 'ahua',
    name: 'Ahua',
    traditionalChineseTitle: 'FF14中毒作息昏亂大師',
    role: 'KV Designer & Production Team',
    image: 'assets/images/members/ahua.png',
  },
  {
    id: 'popo',
    name: 'Popo',
    traditionalChineseTitle: 'J人程式大師',
    role: 'App Programmer & Production team',
    image: 'assets/images/members/popo.png',
  },
  {
    id: 'yasaaai',
    name: 'Yasaaai',
    traditionalChineseTitle: '同人女女關係性大師',
    role: 'Relationship inspection consultant',
    image: 'assets/images/members/yasaaai.png',
  },
  {
    id: 'ethan-yes',
    name: 'Ethan',
    traditionalChineseTitle: '返圖拖延症大師',
    role: 'Photographer & Production team',
    image: 'assets/images/members/ethan-yes.png',
  },
  {
    id: 'riki',
    name: 'Riki',
    traditionalChineseTitle: 'RIKI大師',
    role: 'Production team',
    image: 'assets/images/members/riki.png',
  },
];
