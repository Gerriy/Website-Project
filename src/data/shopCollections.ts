import type { Locale } from '../utils/paths';

export interface ShopCollection {
  slug: string;
  label: string;
  collectionId?: string;
  snippetPath?: string;
  isDefault?: boolean;
}

interface ShopCollectionSource {
  slug: string;
  labels: Record<Locale, string>;
  collectionId?: string;
  snippetPath?: string;
  isDefault?: boolean;
}

/**
 * 作品分類 filter source of truth.
 *
 * For future Shopify Buy Button snippets, place HTML files in:
 * public/shopify-snippets/
 *
 * Recommended filename format:
 * public/shopify-snippets/{slug}.html
 */
const themeCollectionSources: ShopCollectionSource[] = [
  {
    slug: 'all',
    labels: { zh: '全部', en: 'All', ja: 'すべて' },
    collectionId: '319229034543',
    isDefault: true,
  },
  {
    slug: 'blue-archive',
    labels: { zh: '蔚藍檔案', en: 'Blue Archive', ja: 'ブルーアーカイブ' },
    collectionId: '319233294383',
  },
  {
    slug: 'monster-hunter',
    labels: { zh: '魔物獵人', en: 'Monster Hunter', ja: 'モンスターハンター' },
    collectionId: '319252561967',
  },
  {
    slug: 'dungeon-meshi',
    labels: { zh: '迷宮飯', en: 'Dungeon Meshi', ja: 'ダンジョン飯' },
    collectionId: '319252627503',
  },
  {
    slug: 'tens',
    labels: { zh: '轉生史萊姆', en: 'TenSura', ja: '転スラ' },
    collectionId: '321754693679',
  },
  {
    slug: 'splatoon',
    labels: { zh: '斯普拉遁', en: 'Splatoon', ja: 'スプラトゥーン' },
    collectionId: '319252660271',
  },
  {
    slug: 'legend-of-zelda',
    labels: { zh: '薩爾達傳說', en: 'The Legend of Zelda', ja: 'ゼルダの伝説' },
    collectionId: '319252725807',
  },
  {
    slug: 'mygo-mujica',
    labels: { zh: 'MyGO!!!!! / Ave Mujica', en: 'MyGO!!!!! / Ave Mujica', ja: 'MyGO!!!!! / Ave Mujica' },
    collectionId: '319252791343',
  },
  {
    slug: 'project-sekai',
    labels: { zh: '世界計畫', en: 'Project Sekai', ja: 'プロジェクトセカイ' },
    collectionId: '319252856879',
  },
  {
    slug: 'vocaloid',
    labels: { zh: 'VOCALOID', en: 'VOCALOID', ja: 'VOCALOID' },
    snippetPath: '/shopify-snippets/vocaloid.html',
  },
  {
    slug: 'pokemon',
    labels: { zh: '寶可夢', en: 'Pokémon', ja: 'ポケモン' },
    collectionId: '319252922415',
  },
  {
    slug: 'elden-ring',
    labels: { zh: '艾爾登法環', en: 'Elden Ring', ja: 'エルデンリング' },
    collectionId: '319252987951',
  },
  {
    slug: 'ffxiv',
    labels: { zh: '最終幻想14', en: 'FFXIV', ja: 'FF14' },
    collectionId: '319253020719',
  },
  {
    slug: 'vtuber',
    labels: { zh: 'Vtuber', en: 'VTuber', ja: 'VTuber' },
    collectionId: '319253053487',
  },
];

export function getThemeCollections(locale: Locale = 'zh'): ShopCollection[] {
  return themeCollectionSources.map(({ labels, ...rest }) => ({
    ...rest,
    label: labels[locale] ?? labels.zh,
  }));
}

export const themeCollections: ShopCollection[] = getThemeCollections('zh');
