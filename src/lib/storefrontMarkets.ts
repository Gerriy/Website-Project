import type { Money, StorefrontCountryCode } from './shopifyStorefront';

export const DEFAULT_STOREFRONT_COUNTRY: StorefrontCountryCode = 'HK';
export const MARKET_STORAGE_KEY = 'masta-dan-storefront-country';
export const CART_STORAGE_KEY = 'masta-dan-storefront-cart-id';

export const STOREFRONT_MARKETS: Array<{
  countryCode: StorefrontCountryCode;
  countryLabel: string;
  currencyLabel: string;
}> = [
  { countryCode: 'HK', countryLabel: '香港', currencyLabel: 'HK$' },
  { countryCode: 'TW', countryLabel: '台灣', currencyLabel: 'NT$' },
];

const LEGACY_CART_STORAGE_KEYS = [`${CART_STORAGE_KEY}-hk`, `${CART_STORAGE_KEY}-tw`];
const LOCAL_DEVELOPMENT_HOSTS = new Set(['localhost', '127.0.0.1', '::1']);

function asStorefrontCountry(value?: string | null): StorefrontCountryCode | null {
  const normalized = value?.trim().toUpperCase();
  return normalized === 'HK' || normalized === 'TW' ? normalized : null;
}

export function resolveInitialStorefrontCountry(options: {
  search: string;
  hostname: string;
  storedCountry?: string | null;
  languages?: readonly string[];
  timeZone?: string;
}): StorefrontCountryCode {
  if (LOCAL_DEVELOPMENT_HOSTS.has(options.hostname)) {
    const forcedCountry = asStorefrontCountry(new URLSearchParams(options.search).get('market'));
    if (forcedCountry) return forcedCountry;
  }

  const storedCountry = asStorefrontCountry(options.storedCountry);
  if (storedCountry) return storedCountry;

  if (options.timeZone === 'Asia/Taipei') return 'TW';
  if (options.languages?.some((language) => /(?:^|-)TW(?:-|$)/i.test(language))) return 'TW';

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
