import type { Money, StorefrontCountryCode } from './shopifyStorefront';
import type { Locale } from '../utils/paths';

export const DEFAULT_STOREFRONT_COUNTRY: StorefrontCountryCode = 'HK';
export const CART_STORAGE_KEY = 'masta-dan-storefront-cart-id';

export interface StorefrontMarketOption {
  countryCode: StorefrontCountryCode;
  countryLabel: string;
  currencyLabel: string;
}

const MARKET_LABELS: Record<Locale, Record<StorefrontCountryCode, string>> = {
  zh: { HK: '香港', TW: '台灣' },
  en: { HK: 'Hong Kong', TW: 'Taiwan' },
  ja: { HK: '香港', TW: '台湾' },
};

export function getStorefrontMarkets(locale: Locale = 'zh'): StorefrontMarketOption[] {
  const labels = MARKET_LABELS[locale] ?? MARKET_LABELS.zh;
  return [
    { countryCode: 'HK', countryLabel: labels.HK, currencyLabel: 'HK$' },
    { countryCode: 'TW', countryLabel: labels.TW, currencyLabel: 'NT$' },
  ];
}

export const STOREFRONT_MARKETS: StorefrontMarketOption[] = getStorefrontMarkets('zh');

const LEGACY_CART_STORAGE_KEYS = [`${CART_STORAGE_KEY}-hk`, `${CART_STORAGE_KEY}-tw`];
const LOCAL_DEVELOPMENT_HOSTS = new Set(['localhost', '127.0.0.1', '::1']);

function asStorefrontCountry(value?: string | null): StorefrontCountryCode | null {
  const normalized = value?.trim().toUpperCase();
  return normalized === 'HK' || normalized === 'TW' ? normalized : null;
}

export function resolveInitialStorefrontCountry(options: {
  search: string;
  hostname: string;
}): StorefrontCountryCode {
  if (LOCAL_DEVELOPMENT_HOSTS.has(options.hostname)) {
    const forcedCountry = asStorefrontCountry(new URLSearchParams(options.search).get('market'));
    if (forcedCountry) return forcedCountry;
  }

  return DEFAULT_STOREFRONT_COUNTRY;
}

export function readStoredCartId(storage: Storage, countryCode: StorefrontCountryCode): string | null {
  const currentCartId = storage.getItem(CART_STORAGE_KEY);
  if (currentCartId) return currentCartId;

  const preferredLegacyKey = `${CART_STORAGE_KEY}-${countryCode.toLowerCase()}`;
  const orderedLegacyKeys = [preferredLegacyKey, ...LEGACY_CART_STORAGE_KEYS.filter((key) => key !== preferredLegacyKey)];
  for (const key of orderedLegacyKeys) {
    const legacyCartId = storage.getItem(key);
    if (legacyCartId) return legacyCartId;
  }

  return null;
}

export function persistCartId(storage: Storage, cartId: string) {
  storage.setItem(CART_STORAGE_KEY, cartId);
  LEGACY_CART_STORAGE_KEYS.forEach((key) => storage.removeItem(key));
}

export function clearStoredCartId(storage: Storage) {
  storage.removeItem(CART_STORAGE_KEY);
  LEGACY_CART_STORAGE_KEYS.forEach((key) => storage.removeItem(key));
}

export function formatStorefrontMoney(money?: Money) {
  if (!money) return '';
  const amount = Number(money.amount);
  if (Number.isNaN(amount)) return `${money.currencyCode} ${money.amount}`;

  return new Intl.NumberFormat('en-HK', {
    style: 'currency',
    currency: money.currencyCode,
    currencyDisplay: 'symbol',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}
