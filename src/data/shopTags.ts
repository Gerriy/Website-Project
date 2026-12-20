export type ShopTagCategory = 'Creator' | 'Theme' | 'Other';

export interface ShopTagDefinition {
  shopifyTag: string;
  category: ShopTagCategory;
  displayEn: string;
  displayCn: string;
  displayJa: string;
  aliases?: string[];
  color: string;
}

export interface ProductTagBadge {
  sourceTag: string;
  category: ShopTagCategory;
  displayEn: string;
  displayCn: string;
  displayJa: string;
  color: string;
  priority: number;
}

/**
 * Tag display source of truth.
 *
 * Source: reference/tag-color-definition.csv + reference/tag-color-definition.xlsx.
 * The CSV is Big5 encoded; keep this TypeScript file UTF-8.
 */
export const shopTagDefinitions: ShopTagDefinition[] = [
  { shopifyTag: 'Ahua', category: 'Creator', displayEn: 'Ahua', displayCn: 'Ahua', displayJa: 'Ahua', color: '#f6a6c8' },
  { shopifyTag: 'Chow', category: 'Creator', displayEn: 'Chowee', displayCn: 'Chow', displayJa: 'Chowee', color: '#d4edbc' },
  { shopifyTag: 'Gerri', category: 'Creator', displayEn: 'Gerri', displayCn: 'Gerry', displayJa: 'Gerri', color: '#7fd7f4' },
  { shopifyTag: 'MastaDan', category: 'Creator', displayEn: 'MastaDan', displayCn: 'MastaDan', displayJa: 'MastaDan', color: '#4e98ef' },
  { shopifyTag: 'P', category: 'Creator', displayEn: 'P-Chan', displayCn: 'P-Chan', displayJa: 'P-Chan', color: '#b4beeb' },
  { shopifyTag: 'Riki', category: 'Creator', displayEn: 'Riki', displayCn: 'Riki', displayJa: 'Riki', color: '#63676a' },
  { shopifyTag: 'YY', category: 'Creator', displayEn: 'YY', displayCn: 'YY', displayJa: 'YY', color: '#ffbd5a' },
  { shopifyTag: 'Yasaaai', category: 'Creator', displayEn: 'Yasaaai', displayCn: 'Yasaaai', displayJa: 'Yasaaai', color: '#b6e2dc' },
  { shopifyTag: 'BA', category: 'Theme', displayEn: 'Blue Archive', displayCn: '蔚藍檔案', displayJa: 'ブルーアーカイブ', color: '#55aee8' },
  { shopifyTag: 'MH', category: 'Theme', displayEn: 'Monster Hunter', displayCn: '魔物獵人', displayJa: 'モンスターハンター', color: '#7d9b57' },
  { shopifyTag: 'DM', category: 'Theme', displayEn: 'Dungeon Meshi', displayCn: '迷宮飯', displayJa: 'ダンジョン飯', color: '#d8914f' },
  { shopifyTag: 'TENS', category: 'Theme', displayEn: 'TenSura', displayCn: '轉生史萊姆', displayJa: '転スラ', aliases: ['TENS'], color: '#79cbe8' },
  { shopifyTag: 'SPTN', category: 'Theme', displayEn: 'Splatoon', displayCn: '斯普拉遁', displayJa: 'スプラトゥーン', color: '#e84da1' },
  { shopifyTag: 'ZELD', category: 'Theme', displayEn: 'Legend of Zelda', displayCn: '薩爾達傳說', displayJa: 'ゼルダの伝説', color: '#65b96d' },
  { shopifyTag: 'MYMU', category: 'Theme', displayEn: 'MyGO!!!!! / Ave Mujica', displayCn: 'MyGO!!!!! / Ave Mujica', displayJa: 'MyGO!!!!! / Ave Mujica', aliases: ['MygoMujica'], color: '#7768de' },
  { shopifyTag: 'PRSK', category: 'Theme', displayEn: 'Project Sekai', displayCn: '世界計畫', displayJa: 'プロジェクトセカイ', color: '#ff8bbd' },
  { shopifyTag: 'V', category: 'Theme', displayEn: 'VOCALOID', displayCn: 'VOCALOID', displayJa: 'VOCALOID', aliases: ['Vocaloid'], color: '#56c7de' },
  { shopifyTag: 'POKE', category: 'Theme', displayEn: 'Pokémon', displayCn: '寶可夢', displayJa: 'ポケモン', aliases: ['Pokemon'], color: '#f4c84f' },
  { shopifyTag: 'ELDR', category: 'Theme', displayEn: 'Elden Ring', displayCn: '艾爾登法環', displayJa: 'エルデンリング', color: '#b08c5b' },
  { shopifyTag: 'FF', category: 'Theme', displayEn: 'FFXIV', displayCn: '最終幻想14', displayJa: 'FF14', color: '#7c8ea7' },
  { shopifyTag: 'VTB', category: 'Theme', displayEn: 'VTuber', displayCn: 'Vtuber', displayJa: 'VTuber', aliases: ['Vtuber'], color: '#c27fe8' },
];

const tagMap = new Map<string, ShopTagDefinition>();
shopTagDefinitions.forEach((tag) => {
  [tag.shopifyTag, tag.displayEn, tag.displayCn, tag.displayJa, ...(tag.aliases ?? [])].forEach((alias) => {
    tagMap.set(alias.toLowerCase(), tag);
  });
});
const categoryPriority: Record<ShopTagCategory, number> = {
  Creator: 0,
  Theme: 1,
  Other: 2,
};

export function buildProductTagBadges(tags: string[] = []): ProductTagBadge[] {
  return tags
    .map((rawTag, originalIndex) => {
      const sourceTag = String(rawTag || '').trim();
      if (!sourceTag) return null;

      const definition = tagMap.get(sourceTag.toLowerCase());
      const category = definition?.category || 'Other';
      const definitionIndex = definition ? shopTagDefinitions.indexOf(definition) : originalIndex;

      return {
        sourceTag,
        category,
        displayEn: definition?.displayEn || sourceTag,
        displayCn: definition?.displayCn || sourceTag,
        displayJa: definition?.displayJa || sourceTag,
        color: definition?.color || '#9aa9bc',
        priority: categoryPriority[category] * 1000 + definitionIndex,
      };
    })
    .filter((tag): tag is ProductTagBadge => Boolean(tag))
    .sort((a, b) => a.priority - b.priority || a.displayEn.localeCompare(b.displayEn));
}
