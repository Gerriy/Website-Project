import type { Locale } from '../utils/paths';

export interface ShopCreatorFilter {
  slug: string;
  label: string;
  collectionId?: string;
  snippetPath?: string;
  isDefault?: boolean;
}

interface ShopCreatorFilterSource {
  slug: string;
  labels: Record<Locale, string>;
  collectionId?: string;
  snippetPath?: string;
  isDefault?: boolean;
}

/**
 * 創作者分類 filter source of truth.
 *
 * Labels are from reference/creator-list.txt.
 * Shopify collection/snippet wiring can be added here as each creator collection becomes ready.
 */
const creatorFilterSources: ShopCreatorFilterSource[] = [
  {
    slug: 'all',
    labels: { zh: '全部', en: 'All', ja: 'すべて' },
    collectionId: '319229034543',
    isDefault: true,
  },
  {
    slug: 'ahua',
    labels: { zh: 'Ahua', en: 'Ahua', ja: 'Ahua' },
    collectionId: '319252594735',
  },
  {
    slug: 'chowee',
    labels: { zh: 'Chowee', en: 'Chowee', ja: 'Chowee' },
    collectionId: '319252693039',
  },
  {
    slug: 'gerri',
    labels: { zh: 'Gerri', en: 'Gerri', ja: 'Gerri' },
    collectionId: '319252758575',
  },
  {
    slug: 'p-chan',
    labels: { zh: 'P-Chan', en: 'P-Chan', ja: 'P-Chan' },
    collectionId: '319252824111',
  },
  {
    slug: 'riki',
    labels: { zh: 'Riki', en: 'Riki', ja: 'Riki' },
    collectionId: '319256920111',
  },
  {
    slug: 'yasaaai',
    labels: { zh: 'Yasaaai', en: 'Yasaaai', ja: 'Yasaaai' },
    collectionId: '319258034223',
  },
  {
    slug: 'yy',
    labels: { zh: 'YY', en: 'YY', ja: 'YY' },
    collectionId: '319252889647',
  },
];

export function getCreatorFilters(locale: Locale = 'zh'): ShopCreatorFilter[] {
  return creatorFilterSources.map(({ labels, ...rest }) => ({
    ...rest,
    label: labels[locale] ?? labels.zh,
  }));
}

export const creatorFilters: ShopCreatorFilter[] = getCreatorFilters('zh');
