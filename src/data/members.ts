import type { Locale } from '../utils/paths';
import handles from './member-socials.json' with { type: 'json' };

export interface Member {
  id: string;
  name: string;
  traditionalChineseTitle: string;
  englishTitle: string;
  japaneseTitle: string;
  role: string;
  japaneseRole: string;
  image: string;
}

export interface LocalizedMember extends Member {
  displayTitle: string;
  displayRole: string;
}

const platforms = [
  { key: 'x', name: 'X', base: 'https://x.com/', icon: 'x.png' },
  { key: 'instagram', name: 'Instagram', base: 'https://www.instagram.com/', icon: 'instagram.webp' },
  { key: 'threads', name: 'Threads', base: 'https://www.threads.com/@', icon: 'threads.webp' },
] as const;

type Platform = (typeof platforms)[number]['key'];
const handlesByMember: Record<string, Partial<Record<Platform, string | string[]>>> = handles;

export function getMemberProfiles(id: string) {
  return platforms.flatMap(({ key, name, base, icon }) => {
    const entry = handlesByMember[id]?.[key];
    const values = Array.isArray(entry) ? entry : [entry];
    return values.flatMap((value) => {
      const handle = typeof value === 'string' ? value.trim().replace(/^@/, '') : '';
      if (!handle) return [];
      if (!/^[\w.]+$/.test(handle) || !/\w/.test(handle) || (key === 'x' && handle.includes('.'))) {
        console.warn(`Skipping invalid ${name} handle for ${id} in member-socials.json`);
        return [];
      }
      return [{ name, handle: `@${handle}`, href: base + handle, icon: `assets/images/social/${icon}` }];
    });
  });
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
    englishTitle: 'All-Nighter Layout Master',
    japaneseTitle: '徹夜原稿マスター',
    role: 'UI & Stall Designer & Production team',
    japaneseRole: 'UI・ブースデザイン ＆ 制作チーム',
    image: 'assets/images/members/chowee.png',
  },
  {
    id: 'yy',
    name: 'YY',
    traditionalChineseTitle: '厄災分心占卜大師',
    englishTitle: 'Calamity Sidetrack Divination Master',
    japaneseTitle: '厄災よそ見占いマスター',
    role: 'Collaboration & Production team',
    japaneseRole: 'コラボ担当 ＆ 制作チーム',
    image: 'assets/images/members/yy.png',
  },
  {
    id: 'p-chan',
    name: 'P-Chan',
    traditionalChineseTitle: '尚興魷魚乾特工大師',
    englishTitle: 'Inkopolis Cuttlefish Agent Master',
    japaneseTitle: 'ハイカラ・アタリメ特務マスター',
    role: 'Recorder & Production team',
    japaneseRole: '記録係 ＆ 制作チーム',
    image: 'assets/images/members/yasaaai.png',
  },
  {
    id: 'gerri',
    name: 'Gerri',
    traditionalChineseTitle: '女裝看板大師',
    englishTitle: 'Crossdressing Booth-Mascot Master',
    japaneseTitle: '女装看板マスター',
    role: 'Web Programmer & Production team',
    japaneseRole: 'Webプログラマー ＆ 制作チーム',
    image: 'assets/images/members/gerri.png',
  },
  {
    id: 'ahua',
    name: 'Ahua',
    traditionalChineseTitle: 'FF14中毒作息昏亂大師',
    englishTitle: 'FF14-Addicted Wrecked-Sleep Master',
    japaneseTitle: 'FF14中毒・昼夜逆転マスター',
    role: 'KV Designer & Production Team',
    japaneseRole: 'KVデザイナー ＆ 制作チーム',
    image: 'assets/images/members/ahua.png',
  },
  {
    id: 'popo',
    name: 'Popo',
    traditionalChineseTitle: 'J人程式大師',
    englishTitle: 'Type-J Planner Coding Master',
    japaneseTitle: 'ガチJ型プログラミングマスター',
    role: 'App Programmer & Production team',
    japaneseRole: 'アプリプログラマー ＆ 制作チーム',
    image: 'assets/images/members/popo.png',
  },
  {
    id: 'yasaaai',
    name: 'Yasaaai',
    traditionalChineseTitle: '同人女女關係性大師',
    englishTitle: 'Doujin Yuri-Dynamics Master',
    japaneseTitle: '同人・女女関係性マスター',
    role: 'Relationship inspection consultant',
    japaneseRole: '関係性監査コンサルタント',
    image: 'assets/images/members/p-chan.png',
  },
  {
    id: 'ethan-yes',
    name: 'Ethan',
    traditionalChineseTitle: '返圖拖延症大師',
    englishTitle: 'Photo-Delivery Procrastination Master',
    japaneseTitle: '写真現像先延ばしマスター',
    role: 'Photographer & Production team',
    japaneseRole: 'フォトグラファー ＆ 制作チーム',
    image: 'assets/images/members/ethan-yes.png',
  },
  {
    id: 'riki',
    name: 'Riki',
    traditionalChineseTitle: 'RIKI大師',
    englishTitle: 'Master RIKI',
    japaneseTitle: 'RIKIマスター',
    role: 'Production team',
    japaneseRole: '制作チーム',
    image: 'assets/images/members/riki.png',
  },
];

export function getLocalizedMembers(locale: Locale = 'zh'): LocalizedMember[] {
  return members.map((member) => ({
    ...member,
    displayTitle: member.traditionalChineseTitle,
    displayRole: locale === 'ja' ? member.japaneseRole : member.role,
  }));
}
